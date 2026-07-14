import { useState, useEffect } from 'react';
import { 
  Header, 
  Sidebar, 
  BottomNav 
} from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Registry } from './components/Registry';
import { CustomerDetail } from './components/CustomerDetail';
import { NewInteractionModal } from './components/NewInteractionModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { Customers } from './components/Customers';
import { Settings } from './components/Settings';
import { Customer, Interaction, TeamMember, ActiveScreen } from './types';
import { 
  INITIAL_CUSTOMERS, 
  INITIAL_INTERACTIONS, 
  INITIAL_TEAM_MEMBERS 
} from './data/mockData';
import { CheckCircle, X } from 'lucide-react';

export default function App() {
  // Screens and Detail views
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('Dashboard');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  
  // Data State with LocalStorage Caches
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('cr_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [interactions, setInteractions] = useState<Interaction[]>(() => {
    const saved = localStorage.getItem('cr_interactions');
    return saved ? JSON.parse(saved) : INITIAL_INTERACTIONS;
  });

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
    const saved = localStorage.getItem('cr_team_members');
    return saved ? JSON.parse(saved) : INITIAL_TEAM_MEMBERS;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  
  // Custom Toast Message state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Admin Login States
  const [isAdminLogged, setIsAdminLogged] = useState<boolean>(() => {
    return localStorage.getItem('cr_is_admin') === 'true';
  });
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);

  const handleAdminLogout = () => {
    setIsAdminLogged(false);
    localStorage.setItem('cr_is_admin', 'false');
    triggerToast('Logged out of Admin Mode');
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminLogged(true);
    localStorage.setItem('cr_is_admin', 'true');
    triggerToast('Successfully authenticated as Administrator');
  };

  const handleDeleteInteraction = (id: string) => {
    setInteractions((prev) => prev.filter((item) => item.id !== id));
    triggerToast('Interaction successfully deleted');
  };

  const handleUpdateCustomerTier = (customerId: string, tier: 'Platinum' | 'Gold' | 'Silver' | 'Standard') => {
    setCustomers((prev) => 
      prev.map((c) => c.id === customerId ? { ...c, tier } : c)
    );
    setSelectedCustomer((prev) => {
      if (prev && prev.id === customerId) {
        return { ...prev, tier };
      }
      return prev;
    });
    triggerToast(`Customer tier updated to ${tier}`);
  };

  const handleUpdateCustomerSentiment = (customerId: string, sentiment: number) => {
    setCustomers((prev) => 
      prev.map((c) => c.id === customerId ? { ...c, sentiment } : c)
    );
    setSelectedCustomer((prev) => {
      if (prev && prev.id === customerId) {
        return { ...prev, sentiment };
      }
      return prev;
    });
  };

  // Sync back to localstorage whenever state changes
  useEffect(() => {
    localStorage.setItem('cr_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('cr_interactions', JSON.stringify(interactions));
  }, [interactions]);

  useEffect(() => {
    localStorage.setItem('cr_team_members', JSON.stringify(teamMembers));
  }, [teamMembers]);

  // Handle Toast Trigger
  const triggerToast = (message: string) => {
    setToastMessage(message);
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 4000);
    return () => clearTimeout(timer);
  };

  // Add new interaction handler
  const handleAddInteraction = (newInt: Omit<Interaction, 'id' | 'timestamp' | 'date'>) => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const generatedId = `REG-${randomNum}`;
    
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    const formattedTime = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    const fullInteraction: Interaction = {
      ...newInt,
      id: generatedId,
      date: formattedDate,
      timestamp: `Today, ${formattedTime}`
    };

    // Update Interactions List (prepend)
    setInteractions((prev) => [fullInteraction, ...prev]);

    // Increment Customer Case Counters & update sentiment dynamically
    setCustomers((prevCustomers) => 
      prevCustomers.map((cust) => {
        if (cust.id === newInt.customerId || cust.name === newInt.customerName) {
          const updatedIssues = cust.totalIssues + 1;
          // Update sentiment slightly on logging positive tags
          let newSentiment = cust.sentiment;
          if (newInt.tags.includes('feedback') || newInt.tags.includes('appreciation')) {
            newSentiment = Math.min(100, cust.sentiment + 5);
          } else if (newInt.priority === 'High') {
            newSentiment = Math.max(10, cust.sentiment - 5);
          }
          return {
            ...cust,
            totalIssues: updatedIssues,
            sentiment: newSentiment
          };
        }
        return cust;
      })
    );

    // If we're logged in/looking at a specific customer details, auto-refresh detail binding
    if (selectedCustomer && (selectedCustomer.id === newInt.customerId || selectedCustomer.name === newInt.customerName)) {
      setSelectedCustomer(prev => {
        if (!prev) return null;
        const updatedIssues = prev.totalIssues + 1;
        let newSentiment = prev.sentiment;
        if (newInt.tags.includes('feedback') || newInt.tags.includes('appreciation')) {
          newSentiment = Math.min(100, prev.sentiment + 5);
        } else if (newInt.priority === 'High') {
          newSentiment = Math.max(10, prev.sentiment - 5);
        }
        return {
          ...prev,
          totalIssues: updatedIssues,
          sentiment: newSentiment
        };
      });
    }

    setShowModal(false);
    triggerToast('Interaction successfully logged');
  };

  // Toggle Live Team Member Support status
  const handleUpdateTeamMemberStatus = (id: string, status: 'On Call' | 'Available' | 'Away') => {
    setTeamMembers((prev) => 
      prev.map((member) => member.id === id ? { ...member, status } : member)
    );
    triggerToast(`Agent status changed to ${status}`);
  };

  // Reset all state back to pristine default initial values
  const handleResetData = () => {
    setCustomers(INITIAL_CUSTOMERS);
    setInteractions(INITIAL_INTERACTIONS);
    setTeamMembers(INITIAL_TEAM_MEMBERS);
    setSelectedCustomer(null);
    setActiveScreen('Dashboard');
    triggerToast('Registry cache cleared and restored');
  };

  // Handle drill-down selections
  const handleCustomerSelect = (customer: Customer) => {
    setSelectedCustomer(customer);
  };

  const handleBackClick = () => {
    setSelectedCustomer(null);
  };

  const handleTabChange = (screen: ActiveScreen) => {
    setSelectedCustomer(null);
    setActiveScreen(screen);
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-gray-900 font-sans flex flex-col antialiased">
      {/* Universal Top Bar Header */}
      <Header 
        activeScreen={activeScreen} 
        showBackButton={!!selectedCustomer}
        onBackClick={handleBackClick}
        isAdminLogged={isAdminLogged}
        onAdminLoginClick={() => setShowAdminLoginModal(true)}
        onAdminLogout={handleAdminLogout}
      />

      <div className="flex flex-1 w-full max-w-[1440px] mx-auto">
        {/* Desktop Left Rail Navigation (Sticky) */}
        <Sidebar 
          activeScreen={activeScreen} 
          onTabChange={handleTabChange} 
        />

        {/* Primary Screen viewport Container */}
        <main className="flex-1 px-4 md:px-10 py-6 md:pl-28 w-full transition-all">
          {selectedCustomer ? (
            <CustomerDetail 
              customer={selectedCustomer} 
              interactions={interactions}
              onBackClick={handleBackClick}
              onAddInteractionClick={() => setShowModal(true)}
              isAdminLogged={isAdminLogged}
              onDeleteInteraction={handleDeleteInteraction}
              onUpdateCustomerTier={handleUpdateCustomerTier}
              onUpdateCustomerSentiment={handleUpdateCustomerSentiment}
            />
          ) : (
            <>
              {activeScreen === 'Dashboard' && (
                <Dashboard 
                  interactions={interactions}
                  customers={customers}
                  teamMembers={teamMembers}
                  onAddEntryClick={() => setShowModal(true)}
                  onCustomerSelect={handleCustomerSelect}
                  onNavigate={handleTabChange}
                  onUpdateTeamMemberStatus={handleUpdateTeamMemberStatus}
                  onSearchQueryChange={setSearchQuery}
                />
              )}

              {activeScreen === 'Registry' && (
                <Registry 
                  interactions={interactions}
                  customers={customers}
                  onCustomerSelect={handleCustomerSelect}
                  searchQuery={searchQuery}
                  onSearchQueryChange={setSearchQuery}
                  isAdminLogged={isAdminLogged}
                  onDeleteInteraction={handleDeleteInteraction}
                />
              )}

              {activeScreen === 'Customers' && (
                <Customers 
                  customers={customers}
                  onCustomerSelect={handleCustomerSelect}
                />
              )}

              {activeScreen === 'Settings' && (
                <Settings 
                  teamMembers={teamMembers}
                  onResetData={handleResetData}
                  onToggleStatus={handleUpdateTeamMemberStatus}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Floating Action Button (FAB) on Mobile Layout */}
      {!showModal && !selectedCustomer && (
        <button 
          onClick={() => setShowModal(true)}
          className="fixed bottom-24 right-6 md:hidden w-14 h-14 bg-black text-white rounded-full shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40"
          aria-label="Add interaction"
        >
          <span className="text-2xl font-bold">+</span>
        </button>
      )}

      {/* Mobile Bottom Navigation Rail */}
      <BottomNav 
        activeScreen={activeScreen} 
        onTabChange={handleTabChange} 
      />

      {/* Dynamic Slide-Over Form Modal Overlay */}
      {showModal && (
        <NewInteractionModal 
          customers={customers}
          onClose={() => setShowModal(false)}
          onSubmit={handleAddInteraction}
        />
      )}

      {/* Admin Login Modal Overlay */}
      {showAdminLoginModal && (
        <AdminLoginModal 
          onClose={() => setShowAdminLoginModal(false)}
          onLoginSuccess={handleAdminLoginSuccess}
        />
      )}

      {/* Success Slide-In Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5 animate-slide-up z-50">
          <CheckCircle className="w-5 h-5 text-teal-400 shrink-0" />
          <span className="text-xs font-bold tracking-wide uppercase">{toastMessage}</span>
          <button 
            onClick={() => setToastMessage(null)}
            className="p-0.5 hover:bg-gray-800 rounded text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
