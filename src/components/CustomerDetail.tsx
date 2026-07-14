import React, { useState, useEffect } from 'react';
import { 
  Star, 
  Plus, 
  MoreHorizontal, 
  MapPin, 
  Calendar, 
  Globe, 
  Check, 
  MessageSquare, 
  AlertTriangle, 
  Phone,
  Paperclip,
  TrendingUp,
  X,
  FileText,
  Trash2,
  ShieldAlert
} from 'lucide-react';
import { Customer, Interaction } from '../types';

interface CustomerDetailProps {
  customer: Customer;
  interactions: Interaction[];
  onBackClick: () => void;
  onAddInteractionClick: () => void;
  isAdminLogged: boolean;
  onDeleteInteraction: (id: string) => void;
  onUpdateCustomerTier: (customerId: string, tier: 'Platinum' | 'Gold' | 'Silver' | 'Standard') => void;
  onUpdateCustomerSentiment: (customerId: string, sentiment: number) => void;
}

export const CustomerDetail: React.FC<CustomerDetailProps> = ({
  customer,
  interactions,
  onBackClick,
  onAddInteractionClick,
  isAdminLogged,
  onDeleteInteraction,
  onUpdateCustomerTier,
  onUpdateCustomerSentiment
}) => {
  const [gaugeOffset, setGaugeOffset] = useState(251.2); // Full empty stroke-dashoffset

  // Filter interactions specific to this customer
  const customerInteractions = interactions.filter(
    (item) => item.customerId === customer.id || item.customerName === customer.name
  );

  // Sentiment circle calculation:
  // r = 40, circumference = 2 * PI * r = 251.2
  const percentage = customer.sentiment;
  const strokeOffset = 251.2 - (251.2 * percentage) / 100;

  useEffect(() => {
    // Smooth gauge animation on mounting
    const timer = setTimeout(() => {
      setGaugeOffset(strokeOffset);
    }, 300);
    return () => clearTimeout(timer);
  }, [strokeOffset]);

  // Timeline markers based on category/type
  const getTimelineIcon = (category: string, isUrgent: boolean) => {
    const cat = category.toLowerCase();
    if (isUrgent) {
      return (
        <div className="absolute -left-9 w-8 h-8 rounded-full bg-red-100 flex items-center justify-center border-4 border-white text-red-600 shadow-sm">
          <AlertTriangle className="w-3.5 h-3.5" />
        </div>
      );
    }
    if (cat.includes('refund') || cat.includes('billing')) {
      return (
        <div className="absolute -left-9 w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center border-4 border-white text-teal-600 shadow-sm">
          <Check className="w-4 h-4 font-bold" />
        </div>
      );
    }
    if (cat.includes('inquiry') || cat.includes('feedback')) {
      return (
        <div className="absolute -left-9 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center border-4 border-white text-blue-600 shadow-sm">
          <MessageSquare className="w-3.5 h-3.5" />
        </div>
      );
    }
    return (
      <div className="absolute -left-9 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border-4 border-white text-gray-600 shadow-sm">
        <Phone className="w-3.5 h-3.5" />
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header: Customer Name & Contact */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-gray-100">
        <div className="flex items-start gap-5">
          {customer.avatar ? (
            <div className="w-20 h-20 rounded-2xl bg-gray-100 overflow-hidden border border-gray-200 shadow-sm shrink-0">
              <img 
                className="w-full h-full object-cover" 
                alt={customer.name} 
                src={customer.avatar}
              />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center overflow-hidden border border-blue-100 shadow-sm shrink-0 font-bold text-2xl text-blue-700">
              {customer.name.slice(0, 2).toUpperCase()}
            </div>
          )}
          
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{customer.name}</h2>
            <p className="text-sm font-medium text-gray-500 mt-1.5">{customer.email} • {customer.phone}</p>
            <div className="flex flex-wrap items-center gap-2.5 mt-3">
              {isAdminLogged ? (
                <div className="flex flex-wrap items-center gap-1 bg-gray-50 p-1.5 rounded-xl border border-gray-200">
                  <span className="text-[10px] font-bold text-gray-500 px-2 uppercase tracking-wide">Set Tier:</span>
                  {(['Standard', 'Silver', 'Gold', 'Platinum'] as const).map((t) => {
                    const isSelected = customer.tier === t;
                    return (
                      <button
                        key={t}
                        onClick={() => onUpdateCustomerTier(customer.id, t)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                          isSelected 
                            ? 'bg-black text-white shadow-sm' 
                            : 'text-gray-500 hover:text-black hover:bg-white'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 font-bold text-xs flex items-center gap-1 border border-teal-100/50">
                  <Star className="w-3.5 h-3.5 fill-teal-600 stroke-teal-600" />
                  {customer.tier} Tier
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 font-semibold text-xs border border-gray-200/50">
                ID: {customer.id}
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2.5 w-full lg:w-auto">
          <button 
            onClick={onAddInteractionClick}
            className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-black hover:bg-gray-900 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 shadow-md shadow-gray-100"
          >
            <Plus className="w-4 h-4" />
            Start New Interaction
          </button>
          <button className="p-3 border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 transition-all hover:text-black active:scale-95">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Dashboard Grid (Bento Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Column 1: Stats & Sentiment */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Sentiment Gauge */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 flex flex-col items-center text-center">
            <h3 className="text-xs font-bold text-gray-400 self-start mb-6 uppercase tracking-wider">Customer Sentiment</h3>
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle 
                  className="text-gray-100 stroke-current" 
                  cx="50" 
                  cy="50" 
                  fill="transparent" 
                  r="40" 
                  strokeWidth="8"
                ></circle>
                {/* Gauge fill circle */}
                <circle 
                  className="text-teal-500 stroke-current transition-all duration-1000 ease-in-out" 
                  cx="50" 
                  cy="50" 
                  fill="transparent" 
                  r="40" 
                  strokeWidth="8"
                  strokeDasharray="251.2" 
                  strokeDashoffset={gaugeOffset} 
                  strokeLinecap="round"
                ></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-gray-900">{customer.sentiment}%</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-0.5">Positive</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-6 leading-relaxed">
              Overall satisfaction has increased by 12% since last month due to resolved shipping delays.
            </p>
            {isAdminLogged && (
              <div className="w-full mt-5 pt-4 border-t border-gray-100 flex flex-col items-stretch text-left">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">
                  Override Sentiment Score
                </label>
                <div className="flex items-center gap-3">
                  <input 
                    type="range"
                    min="10"
                    max="100"
                    value={customer.sentiment}
                    onChange={(e) => onUpdateCustomerSentiment(customer.id, parseInt(e.target.value))}
                    className="flex-1 accent-black h-1 bg-gray-100 rounded-lg cursor-pointer"
                  />
                  <span className="text-xs font-bold font-mono text-gray-700 w-8 text-right">{customer.sentiment}%</span>
                </div>
              </div>
            )}
          </div>

          {/* Issues Counter */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-xs font-bold text-gray-400 mb-5 uppercase tracking-wider">Reliability Metrics</h3>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-500">Total Issues Resolved</span>
              <span className="text-xl font-bold text-gray-900">{customer.totalIssues}</span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mb-2">
              <div 
                className="bg-black h-full rounded-full transition-all duration-1000" 
                style={{ width: `${customer.resolutionRate}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center text-[11px] font-bold">
              <span className="text-gray-400">Resolution Rate</span>
              <span className="text-teal-600">{customer.resolutionRate}%</span>
            </div>
          </div>

          {/* Contact Details Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-xs font-bold text-gray-400 mb-5 uppercase tracking-wider">Contact Details</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                <span>{customer.location}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                <Calendar className="w-4 h-4 text-gray-400 shrink-0" />
                <span>Customer since {customer.customerSince}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                <Globe className="w-4 h-4 text-gray-400 shrink-0" />
                <span>{customer.languages.join(', ')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Column 2: Interaction History Timeline */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-gray-900">Interaction History</h3>
              <div className="flex gap-2">
                <button className="text-xs font-bold text-gray-500 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">Filter</button>
                <button className="text-xs font-bold text-gray-500 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">Export</button>
              </div>
            </div>

            {/* Vertical Timeline */}
            <div className="relative pl-8">
              {/* Timeline Line */}
              <div className="absolute left-3.5 top-2 bottom-6 w-0.5 bg-gray-100"></div>

              {/* Entries */}
              <div className="space-y-6">
                {customerInteractions.length > 0 ? (
                  customerInteractions.map((item) => {
                    const isUrgent = item.status === 'Urgent' || item.priority === 'High';
                    return (
                      <div key={item.id} className="relative">
                        {/* Timeline Icon Marker */}
                        {getTimelineIcon(item.category, isUrgent)}
                        
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100/80 hover:border-gray-200 transition-all">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2 gap-1">
                            <h4 className="font-bold text-sm text-gray-900">{item.category}</h4>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] font-semibold text-gray-400">{item.timestamp}</span>
                              {isAdminLogged && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (confirm('Delete this interaction record? This action is irreversible.')) {
                                      onDeleteInteraction(item.id);
                                    }
                                  }}
                                  title="Delete Interaction"
                                  className="p-1 hover:bg-red-100 hover:text-red-700 text-red-500 rounded-lg transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                          
                          <p className="text-xs text-gray-600 leading-relaxed font-medium">
                            {item.description}
                          </p>

                          {/* Render resolution time banner if present */}
                          {item.resolutionTime && (
                            <div className="mt-3 p-2 bg-red-50 border border-red-100/50 rounded-lg text-[11px] font-semibold text-red-700 flex items-center gap-1.5">
                              <AlertTriangle className="w-3 h-3" />
                              Resolution Time: {item.resolutionTime}
                            </div>
                          )}

                          {/* Render file attachment block if present */}
                          {item.fileAttachment && (
                            <div className="flex items-center gap-1.5 mt-3 text-[11px] text-teal-600 hover:text-teal-800 font-bold cursor-pointer hover:underline">
                              <Paperclip className="w-3.5 h-3.5" />
                              <span>View {item.fileAttachment}</span>
                            </div>
                          )}

                          {/* Render tags */}
                          {item.tags.length > 0 && (
                            <div className="mt-3.5 flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span 
                                  key={tag} 
                                  className="px-2 py-0.5 bg-white border border-gray-200/50 rounded text-[9px] font-bold uppercase tracking-wide text-gray-500"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-8 text-center text-gray-400 text-xs font-semibold">
                    No logged interaction history for this customer.
                  </div>
                )}
              </div>

              {/* Load More Older Interactions */}
              {customerInteractions.length > 0 && (
                <div className="mt-8 flex justify-center">
                  <button className="text-xs font-bold text-gray-900 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200 transition-all active:scale-95">
                    Load Older Interactions
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
