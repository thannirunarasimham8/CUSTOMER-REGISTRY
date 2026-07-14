import React, { useState, useMemo } from 'react';
import { 
  Search, 
  AlertCircle, 
  ChevronRight, 
  CreditCard, 
  Wrench, 
  MessageSquare, 
  HelpCircle,
  Phone,
  ArrowRight,
  ShieldAlert,
  ClipboardList,
  AlertOctagon,
  Trash2
} from 'lucide-react';
import { Interaction, Customer } from '../types';

interface RegistryProps {
  interactions: Interaction[];
  customers: Customer[];
  onCustomerSelect: (customer: Customer) => void;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  isAdminLogged?: boolean;
  onDeleteInteraction?: (id: string) => void;
}

type FilterType = 'All' | 'Pending' | 'Resolved' | 'High Priority';

export const Registry: React.FC<RegistryProps> = ({
  interactions,
  customers,
  onCustomerSelect,
  searchQuery,
  onSearchQueryChange,
  isAdminLogged = false,
  onDeleteInteraction
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [visibleCount, setVisibleCount] = useState(6);

  // Filter & Search Logic
  const filteredInteractions = useMemo(() => {
    return interactions.filter((item) => {
      // 1. Search Query Match
      const matchesSearch = 
        item.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // 2. Tab Filter Match
      if (activeFilter === 'All') return true;
      if (activeFilter === 'Pending') return item.status === 'Pending';
      if (activeFilter === 'Resolved') return item.status === 'Resolved';
      if (activeFilter === 'High Priority') {
        return item.priority === 'High' || item.status === 'Urgent';
      }

      return true;
    });
  }, [interactions, searchQuery, activeFilter]);

  // Map Category to Lucide Icon
  const getCategoryIcon = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('billing') || cat.includes('refund')) {
      return <CreditCard className="w-5 h-5 text-teal-600" />;
    }
    if (cat.includes('technical') || cat.includes('escalation') || cat.includes('support')) {
      return <Wrench className="w-5 h-5 text-blue-600" />;
    }
    if (cat.includes('feedback')) {
      return <MessageSquare className="w-5 h-5 text-purple-600" />;
    }
    if (cat.includes('onboarding') || cat.includes('call')) {
      return <Phone className="w-5 h-5 text-indigo-600" />;
    }
    return <HelpCircle className="w-5 h-5 text-gray-500" />;
  };

  const handleCardClick = (interaction: Interaction) => {
    const relatedCustomer = customers.find(c => c.name === interaction.customerName || c.id === interaction.customerId);
    if (relatedCustomer) {
      onCustomerSelect(relatedCustomer);
    }
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Search & Header */}
      <section className="mb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Interaction Registry</h2>
          
          <div className="relative w-full md:max-w-md">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <Search className="w-5 h-5" />
            </span>
            <input 
              type="text" 
              placeholder="Search by customer or issue..."
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-black focus:ring-1 focus:ring-black outline-none transition-all placeholder:text-gray-400 text-sm shadow-sm"
            />
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {(['All', 'Pending', 'Resolved', 'High Priority'] as FilterType[]).map((filter) => {
            const isSelected = activeFilter === filter;
            if (filter === 'High Priority') {
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full font-semibold text-xs tracking-wide transition-all shrink-0 flex items-center gap-1.5 ${
                    isSelected 
                      ? 'bg-red-100 text-red-800 ring-2 ring-red-300' 
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  High Priority
                </button>
              );
            }

            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full font-semibold text-xs tracking-wide transition-all shrink-0 ${
                  isSelected 
                    ? 'bg-black text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </section>

      {/* Interaction List Container */}
      <section className="grid grid-cols-1 gap-3">
        {/* Table Header (Desktop only) */}
        <div className="hidden md:grid grid-cols-12 px-6 py-3.5 bg-gray-50 rounded-xl border border-gray-100 mb-1">
          <div className="col-span-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Customer</div>
          <div className="col-span-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Category</div>
          <div className="col-span-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</div>
          <div className="col-span-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</div>
          <div className="col-span-1 text-right"></div>
        </div>

        {/* Interaction List items */}
        <div className="space-y-3">
          {filteredInteractions.length > 0 ? (
            filteredInteractions.slice(0, visibleCount).map((item) => {
              const isUrgent = item.status === 'Urgent' || item.priority === 'High';
              return (
                <div 
                  key={item.id}
                  onClick={() => handleCardClick(item)}
                  className="bg-white border border-gray-100 rounded-2xl p-4 md:px-6 md:py-4 cursor-pointer hover:shadow-md hover:border-gray-200 transition-all duration-200 group relative overflow-hidden active:scale-[0.995]"
                >
                  {/* Left priority border indicator */}
                  {isUrgent && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-red-600"></div>
                  )}

                  <div className="md:grid md:grid-cols-12 items-center flex flex-wrap gap-y-3">
                    {/* Customer */}
                    <div className="col-span-4 flex items-center gap-3.5 w-full md:w-auto">
                      <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-800 flex items-center justify-center font-bold text-sm shadow-inner shrink-0">
                        {item.customerInitials || item.customerName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-gray-900 group-hover:text-blue-600 transition-colors">
                          {item.customerName}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">#{item.id}</p>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="col-span-3 w-1/2 md:w-auto flex items-center gap-2">
                      <div className="p-1.5 bg-gray-50 rounded-lg shrink-0">
                        {getCategoryIcon(item.category)}
                      </div>
                      <span className="text-sm font-medium text-gray-700">{item.category}</span>
                    </div>

                    {/* Date */}
                    <div className="col-span-2 w-1/2 md:w-auto text-right md:text-left text-sm font-medium text-gray-500">
                      <p>{item.date}</p>
                    </div>

                    {/* Status */}
                    <div className="col-span-2 flex justify-start md:block">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.status === 'Urgent' 
                          ? 'bg-red-100 text-red-800' 
                          : item.status === 'Resolved'
                          ? 'bg-teal-100 text-teal-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {item.status}
                      </span>
                    </div>

                    {/* Action Arrow Icon / Admin Actions */}
                    <div className="col-span-1 text-right flex items-center justify-end gap-1">
                      {isAdminLogged && onDeleteInteraction && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm('Delete this interaction permanently?')) {
                              onDeleteInteraction(item.id);
                            }
                          }}
                          title="Delete interaction record"
                          className="p-1.5 hover:bg-red-50 text-red-500 hover:text-red-700 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-black transition-colors hidden md:block" />
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white border border-dashed border-gray-200 rounded-2xl p-12 text-center text-gray-400">
              <ClipboardList className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p className="text-sm font-medium">No interactions found matching filters.</p>
              <button 
                onClick={() => { onSearchQueryChange(''); setActiveFilter('All'); }}
                className="mt-3 text-xs text-blue-600 hover:underline font-semibold"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Pagination / Load More */}
      {filteredInteractions.length > visibleCount && (
        <div className="mt-8 flex justify-center">
          <button 
            onClick={handleLoadMore}
            className="px-8 py-3 border-2 border-black hover:bg-black hover:text-white text-black font-bold text-xs tracking-wider uppercase rounded-xl transition-all duration-150 active:scale-95 shadow-sm"
          >
            Load More Interactions
          </button>
        </div>
      )}
    </div>
  );
};
