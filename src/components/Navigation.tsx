import React from 'react';
import { 
  Menu, 
  Bell, 
  LayoutDashboard, 
  ClipboardList, 
  Users, 
  Settings as SettingsIcon,
  ArrowLeft,
  Shield,
  ShieldCheck,
  LogOut
} from 'lucide-react';
import { ActiveScreen } from '../types';

interface HeaderProps {
  activeScreen: ActiveScreen;
  onBackClick?: () => void;
  showBackButton?: boolean;
  isAdminLogged: boolean;
  onAdminLoginClick: () => void;
  onAdminLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  activeScreen, 
  onBackClick, 
  showBackButton = false,
  isAdminLogged,
  onAdminLoginClick,
  onAdminLogout
}) => {
  return (
    <header className="w-full top-0 sticky bg-white shadow-sm flex items-center justify-between px-4 md:px-10 h-16 z-40 border-b border-gray-100">
      <div className="flex items-center gap-4">
        {showBackButton ? (
          <button 
            onClick={onBackClick}
            className="p-2 hover:bg-gray-100 transition-colors active:scale-95 duration-100 rounded-full text-gray-700"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <button 
            className="p-2 hover:bg-gray-100 transition-colors active:scale-95 duration-100 rounded-full text-gray-700 md:hidden"
            aria-label="Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-white font-bold text-sm">
            CR
          </div>
          <h1 className="font-bold text-xl tracking-tight text-black">CareRegistry</h1>
          {isAdminLogged && (
            <span className="hidden sm:inline-flex items-center gap-1 ml-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black text-white uppercase tracking-wider animate-pulse border border-gray-700">
              <ShieldCheck className="w-3 h-3" />
              Admin Mode
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Admin Login status button */}
        {isAdminLogged ? (
          <div className="flex items-center gap-2">
            <span className="hidden lg:inline text-xs font-bold text-gray-400 uppercase tracking-wider">
              Administrator
            </span>
            <button
              onClick={onAdminLogout}
              title="Logout from Admin Mode"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 text-red-700 font-bold text-xs hover:bg-red-100 transition-all active:scale-95 duration-150 border border-red-100"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <button
            onClick={onAdminLoginClick}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-50 text-gray-700 font-bold text-xs hover:bg-gray-100 transition-all active:scale-95 duration-150 border border-gray-200/50"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin Login</span>
          </button>
        )}

        <button 
          className="p-2 hover:bg-gray-100 transition-colors active:scale-95 duration-100 rounded-full text-gray-700 relative"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="h-9 w-9 rounded-full overflow-hidden border border-gray-200 shadow-sm cursor-pointer hover:border-gray-300 transition-colors relative group">
          <img 
            className="w-full h-full object-cover" 
            alt="Customer service manager" 
            src={isAdminLogged 
              ? "https://lh3.googleusercontent.com/aida-public/AB6AXuAm8D1yewzJhU3WEUjhUSEqwmoS2VhmPnahv71m7P6PcPvufX9Vg8cYyLxDT6WbPftwYl4TYVmiPD3PDQFpquTNfRlkiuqRq6sQ8_IWVvcYOOkqGcBczVWc7dhORQ_ZKrfO5gidvKwM6_WFUt39dNmFZ9YnNsM-ks9Hfdgpk_4_Mm5KLPp4raCcggqhDtppCCkQK5cFDFNP_BE9tQKZkCZHeJgy66-tYNixVZRT1o6XYPVyEh_X6DjlRg"
              : "https://lh3.googleusercontent.com/aida-public/AB6AXuDzp_UlztszowvBCkgYISTMEwrVg6018I8zJ1SoDVTaz4CHoPMaLxsyrHKcO_vDMiV3CjOXtfvzdrCKKsTBq1M4MLLUQFIKsftZR4M9EtAW-0MgACGd-k0CakCiXI0QnGkDisnOuiHWmQHH45eDunTA4bYn8rTbrGLntjMtrpm296DL-ec5g9HyHGMgHk7jHJEJA3fQXrk1_pwqsDlkGU_5p0PF6zCd13X95d4YdBu2QjqkG_KWp6KVDg"
            }
          />
          {isAdminLogged && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

interface SidebarProps {
  activeScreen: ActiveScreen;
  onTabChange: (screen: ActiveScreen) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeScreen, onTabChange }) => {
  const items = [
    { name: 'Dashboard' as ActiveScreen, icon: LayoutDashboard, label: 'Dashboard' },
    { name: 'Registry' as ActiveScreen, icon: ClipboardList, label: 'Registry' },
    { name: 'Customers' as ActiveScreen, icon: Users, label: 'Customers' },
    { name: 'Settings' as ActiveScreen, icon: SettingsIcon, label: 'Settings' },
  ];

  return (
    <aside className="hidden md:flex fixed left-0 top-16 h-[calc(100vh-64px)] w-20 flex-col items-center py-6 gap-6 bg-white border-r border-gray-100 z-30 shadow-sm">
      {items.map((item) => {
        const IconComponent = item.icon;
        const isActive = activeScreen === item.name;
        return (
          <button
            key={item.name}
            onClick={() => onTabChange(item.name)}
            title={item.label}
            className={`p-3.5 rounded-xl transition-all duration-200 cursor-pointer relative group ${
              isActive 
                ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm' 
                : 'text-gray-400 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <IconComponent className="w-6 h-6" />
            <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-md">
              {item.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
};

interface BottomNavProps {
  activeScreen: ActiveScreen;
  onTabChange: (screen: ActiveScreen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onTabChange }) => {
  const items = [
    { name: 'Dashboard' as ActiveScreen, icon: LayoutDashboard, label: 'Dashboard' },
    { name: 'Registry' as ActiveScreen, icon: ClipboardList, label: 'Registry' },
    { name: 'Customers' as ActiveScreen, icon: Users, label: 'Customers' },
    { name: 'Settings' as ActiveScreen, icon: SettingsIcon, label: 'Settings' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center pt-2 pb-5 px-3 bg-white border-t border-gray-100 shadow-lg z-30">
      {items.map((item) => {
        const IconComponent = item.icon;
        const isActive = activeScreen === item.name;
        return (
          <button
            key={item.name}
            onClick={() => onTabChange(item.name)}
            className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-2xl transition-all ${
              isActive 
                ? 'bg-blue-50 text-blue-600 font-medium' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <IconComponent className="w-5 h-5 mb-0.5" />
            <span className="text-[11px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
