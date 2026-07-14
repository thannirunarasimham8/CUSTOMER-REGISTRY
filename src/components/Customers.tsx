import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Mail, 
  Phone, 
  Star, 
  ChevronRight,
  UserCheck,
  TrendingUp,
  Briefcase
} from 'lucide-react';
import { Customer } from '../types';

interface CustomersProps {
  customers: Customer[];
  onCustomerSelect: (customer: Customer) => void;
}

export const Customers: React.FC<CustomersProps> = ({ customers, onCustomerSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Partner Profiles</h2>
          <p className="text-sm text-gray-500 mt-1">Manage and audit customer tier records, reliability metrics, and active satisfaction grades.</p>
        </div>
        
        <div className="relative w-full md:max-w-md">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-5 h-5" />
          </span>
          <input 
            type="text" 
            placeholder="Search partners by name, email, or region..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-black focus:ring-1 focus:ring-black outline-none transition-all placeholder:text-gray-400 text-sm shadow-sm"
          />
        </div>
      </div>

      {/* Grid of partner cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.length > 0 ? (
          filteredCustomers.map((customer) => (
            <div 
              key={customer.id}
              onClick={() => onCustomerSelect(customer)}
              className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md hover:border-gray-200 cursor-pointer transition-all flex flex-col justify-between group active:scale-[0.99]"
            >
              <div>
                {/* Header info */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    {customer.avatar ? (
                      <div className="w-11 h-11 rounded-xl bg-gray-50 overflow-hidden border border-gray-100 shadow-inner shrink-0">
                        <img src={customer.avatar} alt={customer.name} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center font-bold text-sm text-blue-700 shrink-0">
                        {customer.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h3 className="font-bold text-sm text-gray-900 group-hover:text-blue-600 transition-colors">{customer.name}</h3>
                      <p className="text-[10px] text-gray-400 font-semibold mt-0.5">#{customer.id}</p>
                    </div>
                  </div>
                  
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                    customer.tier === 'Platinum' 
                      ? 'bg-teal-50 text-teal-800' 
                      : customer.tier === 'Gold' 
                      ? 'bg-amber-50 text-amber-800'
                      : customer.tier === 'Silver'
                      ? 'bg-blue-50 text-blue-800'
                      : 'bg-gray-50 text-gray-800'
                  }`}>
                    {customer.tier}
                  </span>
                </div>

                {/* Info Fields */}
                <ul className="space-y-2 mb-5">
                  <li className="flex items-center gap-2 text-xs text-gray-500 font-medium truncate">
                    <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="truncate">{customer.email}</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs text-gray-500 font-medium truncate">
                    <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>{customer.phone}</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs text-gray-500 font-medium truncate">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>{customer.location}</span>
                  </li>
                </ul>
              </div>

              {/* Footer stats */}
              <div>
                <div className="h-px bg-gray-50 w-full mb-3.5"></div>
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <div className="flex flex-col">
                    <span className="text-gray-400 uppercase text-[9px] tracking-wider mb-0.5">Sentiment</span>
                    <span className="text-teal-600">{customer.sentiment}% Positive</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-gray-400 uppercase text-[9px] tracking-wider mb-0.5">Issues Log</span>
                    <span className="text-gray-900">{customer.totalIssues} Cases</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center text-gray-400 font-semibold text-sm">
            No registered partners found matching search criteria.
          </div>
        )}
      </div>
    </div>
  );
};
