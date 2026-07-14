import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Award, 
  ArrowRight, 
  MoreVertical,
  User,
  CheckCircle,
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { Interaction, Customer, TeamMember, ActiveScreen } from '../types';

interface DashboardProps {
  interactions: Interaction[];
  customers: Customer[];
  teamMembers: TeamMember[];
  onAddEntryClick: () => void;
  onCustomerSelect: (customer: Customer) => void;
  onNavigate: (screen: ActiveScreen) => void;
  onUpdateTeamMemberStatus: (id: string, status: 'On Call' | 'Available' | 'Away') => void;
  onSearchQueryChange: (query: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  interactions,
  customers,
  teamMembers,
  onAddEntryClick,
  onCustomerSelect,
  onNavigate,
  onUpdateTeamMemberStatus,
  onSearchQueryChange
}) => {
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [quickSearch, setQuickSearch] = useState('');

  // Calculate stats from actual dynamic list
  const totalInquiries = 1200 + interactions.length;
  const activeIssues = interactions.filter(i => i.status !== 'Resolved').length;
  const urgentCount = interactions.filter(i => i.status === 'Urgent').length;

  // Static chart data matching mockup exactly, but with hover tooltips
  const chartData = [
    { day: 'MON', thisWeek: 55, lastWeek: 40 },
    { day: 'TUE', thisWeek: 40, lastWeek: 45 },
    { day: 'WED', thisWeek: 75, lastWeek: 60 },
    { day: 'THU', thisWeek: 50, lastWeek: 30 },
    { day: 'FRI', thisWeek: 85, lastWeek: 50 },
    { day: 'SAT', thisWeek: 35, lastWeek: 20 },
    { day: 'SUN', thisWeek: 25, lastWeek: 15 },
  ];

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSearch.trim()) {
      onSearchQueryChange(quickSearch);
      onNavigate('Registry');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Welcome & Quick Actions */}
      <section className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard Overview</h2>
          <p className="text-sm text-gray-500 mt-1">Monitor your registry performance and active inquiries.</p>
        </div>
        <div className="flex gap-3 w-full lg:w-auto">
          <button 
            onClick={onAddEntryClick}
            className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-black hover:bg-gray-900 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 shadow-md shadow-gray-100"
          >
            <Plus className="w-4 h-4" />
            Add New Entry
          </button>
          <form onSubmit={handleQuickSearchSubmit} className="flex-grow lg:flex-grow-0 relative">
            <input 
              type="text" 
              placeholder="Search registry..." 
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="w-full lg:w-64 pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-black focus:ring-1 focus:ring-black outline-none transition-all placeholder:text-gray-400 text-sm"
            />
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </form>
        </div>
      </section>

      {/* Metrics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric Card 1 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-200">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Inquiries</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-2">{totalInquiries.toLocaleString()}</h3>
          </div>
          <div className="mt-4 flex items-center text-teal-600 bg-teal-50 self-start px-2.5 py-1 rounded-full text-xs font-bold">
            <TrendingUp className="w-3.5 h-3.5 mr-1" />
            +5.2%
          </div>
        </div>

        {/* Metric Card 2 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-200">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Active Issues</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-2">{activeIssues}</h3>
          </div>
          <div className="mt-4 flex items-center text-red-600 bg-red-50 self-start px-2.5 py-1 rounded-full text-xs font-bold">
            <AlertTriangle className="w-3.5 h-3.5 mr-1" />
            {urgentCount} Urgent
          </div>
        </div>

        {/* Metric Card 3 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-200">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Avg. Resolution</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-2">4h 12m</h3>
          </div>
          <div className="mt-4 flex items-center text-blue-600 bg-blue-50 self-start px-2.5 py-1 rounded-full text-xs font-bold">
            <Clock className="w-3.5 h-3.5 mr-1" />
            -15m from avg
          </div>
        </div>

        {/* Metric Card 4 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-200">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Satisfaction Score</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-2">4.8/5.0</h3>
          </div>
          <div className="mt-4 flex items-center text-teal-600 bg-teal-50 self-start px-2.5 py-1 rounded-full text-xs font-bold">
            <Award className="w-3.5 h-3.5 mr-1" />
            Top 2% Globally
          </div>
        </div>
      </section>

      {/* Bento Grid Main Content */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trends Chart Card */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-lg font-bold text-gray-900">Recent Trends</h4>
              <div className="flex gap-4">
                <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-black"></span> 
                  This Week
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span> 
                  Last Week
                </span>
              </div>
            </div>

            {/* Custom Interactive SVG/Div bar chart */}
            <div className="relative pt-4 pb-2">
              <div className="h-48 flex items-end justify-between gap-4 px-2">
                {chartData.map((d) => (
                  <div 
                    key={d.day} 
                    className="flex-1 bg-gray-50 flex flex-col justify-end h-full rounded-t-lg group relative cursor-pointer"
                    onMouseEnter={() => setHoveredDay(d.day)}
                    onMouseLeave={() => setHoveredDay(null)}
                  >
                    {/* Tooltip on Hover */}
                    {hoveredDay === d.day && (
                      <div className="absolute top-[-36px] left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[11px] font-bold px-2 py-1 rounded shadow-md z-10 whitespace-nowrap">
                        This Wk: {d.thisWeek} | Last Wk: {d.lastWeek}
                      </div>
                    )}
                    {/* Last Week Bar (Behind or underlaid) */}
                    <div 
                      style={{ height: `${d.lastWeek}%` }}
                      className="bg-gray-300 w-full rounded-t-lg opacity-60 absolute bottom-0 transition-all duration-300 group-hover:opacity-80"
                    ></div>
                    {/* This Week Bar (Front overlay) */}
                    <div 
                      style={{ height: `${d.thisWeek}%` }}
                      className="bg-black w-2/3 mx-auto rounded-t-lg absolute bottom-0 left-0 right-0 transition-all duration-300 group-hover:bg-blue-600"
                    ></div>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 font-bold">
                      {d.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="h-px bg-gray-100 w-full mb-4"></div>
            <div className="flex justify-between items-center">
              <p className="text-xs text-gray-500">Volume peaks during business hours (9 AM - 5 PM).</p>
              <button 
                onClick={() => onNavigate('Registry')}
                className="text-black font-semibold text-xs flex items-center hover:underline gap-1 cursor-pointer"
              >
                Full Report 
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Team Live Status Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-5">Live Status</h4>
            <div className="space-y-4">
              {teamMembers.map((member) => (
                <div 
                  key={member.id} 
                  className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group relative"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold text-sm">
                      {member.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">{member.name}</p>
                      <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mt-0.5">
                        {member.status}
                      </p>
                    </div>
                  </div>
                  
                  {/* Interactive Status Changer dropdown menu or single-tap toggler */}
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      member.status === 'On Call' 
                        ? 'bg-teal-500 animate-pulse' 
                        : member.status === 'Available' 
                        ? 'bg-gray-300' 
                        : 'bg-red-500'
                    }`}></span>
                    
                    {/* Status Toggler Button */}
                    <select
                      value={member.status}
                      onChange={(e) => onUpdateTeamMemberStatus(member.id, e.target.value as any)}
                      className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                      title="Change Status"
                    >
                      <option value="On Call">On Call</option>
                      <option value="Available">Available</option>
                      <option value="Away">Away</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="w-full mt-6 py-2.5 rounded-xl border border-dashed border-gray-300 text-gray-500 font-medium text-xs hover:bg-gray-50 hover:text-gray-700 transition-all">
            Manage Team Settings
          </button>
        </div>
      </section>

      {/* Recent Registry Activity */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 flex justify-between items-center border-b border-gray-100">
          <h4 className="text-lg font-bold text-gray-900">Recent Registry Entries</h4>
          <button 
            onClick={() => onNavigate('Registry')}
            className="text-black font-semibold text-xs hover:underline cursor-pointer"
          >
            View All
          </button>
        </div>
        
        {/* Table View (Desktop) & List View (Mobile) */}
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px] hidden md:table">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase">ID</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase">Customer</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase">Issue Category</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase">Status</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase">Timestamp</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {interactions.slice(0, 5).map((item) => {
                const itemCustomer = customers.find(c => c.name === item.customerName);
                return (
                  <tr 
                    key={item.id} 
                    className="hover:bg-gray-50/50 transition-colors cursor-pointer group"
                    onClick={() => itemCustomer && onCustomerSelect(itemCustomer)}
                  >
                    <td className="px-6 py-4 text-xs font-mono text-gray-500 font-medium">#{item.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-[11px]">
                          {item.customerInitials}
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{item.customerName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{item.category}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.status === 'Resolved' 
                          ? 'bg-teal-50 text-teal-800' 
                          : item.status === 'Urgent'
                          ? 'bg-red-50 text-red-800'
                          : 'bg-blue-50 text-blue-800'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-400 font-medium">{item.timestamp}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (itemCustomer) onCustomerSelect(itemCustomer);
                        }}
                        className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-black transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Simple List for Mobile */}
          <div className="md:hidden divide-y divide-gray-100">
            {interactions.slice(0, 5).map((item) => {
              const itemCustomer = customers.find(c => c.name === item.customerName);
              return (
                <div 
                  key={item.id}
                  onClick={() => itemCustomer && onCustomerSelect(itemCustomer)}
                  className="p-4 hover:bg-gray-50 active:bg-gray-100 transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs">
                      {item.customerInitials}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">{item.customerName}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{item.category} • {item.timestamp}</p>
                    </div>
                  </div>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                    item.status === 'Resolved' 
                      ? 'bg-teal-50 text-teal-800' 
                      : item.status === 'Urgent'
                      ? 'bg-red-50 text-red-800'
                      : 'bg-blue-50 text-blue-800'
                  }`}>
                    {item.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
