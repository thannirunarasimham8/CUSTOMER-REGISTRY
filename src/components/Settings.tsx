import React from 'react';
import { 
  RefreshCw, 
  User, 
  Mail, 
  Clock, 
  Database,
  Users,
  ShieldAlert
} from 'lucide-react';
import { TeamMember } from '../types';

interface SettingsProps {
  onResetData: () => void;
  teamMembers: TeamMember[];
  onToggleStatus: (id: string, status: 'On Call' | 'Available' | 'Away') => void;
  userEmail?: string;
}

export const Settings: React.FC<SettingsProps> = ({
  onResetData,
  teamMembers,
  onToggleStatus,
  userEmail = 'tallapureddynarendrakumarreddy@gmail.com'
}) => {
  return (
    <div className="space-y-6 animate-fade-in pb-12 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">CareRegistry Settings</h2>
        <p className="text-sm text-gray-500 mt-1">Configure registry parameters, support team status, and developer environments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Support Agent Management */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-2 text-gray-900 pb-2 border-b border-gray-50">
            <Users className="w-5 h-5 text-gray-500" />
            <h3 className="font-bold text-sm">Active Support Roster</h3>
          </div>
          
          <div className="space-y-3">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-semibold text-xs text-gray-900">{member.name}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Current: {member.status}</p>
                </div>
                <div className="flex gap-1">
                  {(['On Call', 'Available', 'Away'] as const).map((status) => {
                    const isActive = member.status === status;
                    let activeClass = '';
                    if (isActive) {
                      if (status === 'On Call') activeClass = 'bg-teal-500 text-white';
                      if (status === 'Available') activeClass = 'bg-gray-400 text-white';
                      if (status === 'Away') activeClass = 'bg-red-500 text-white';
                    } else {
                      activeClass = 'bg-white hover:bg-gray-100 text-gray-500 border border-gray-200';
                    }

                    return (
                      <button
                        key={status}
                        onClick={() => onToggleStatus(member.id, status)}
                        className={`px-2 py-1 text-[9px] font-bold rounded-lg transition-all uppercase tracking-wide ${activeClass}`}
                      >
                        {status === 'On Call' ? 'Call' : status === 'Available' ? 'Free' : 'Away'}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Database & Mock Data Restorers */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-gray-900 pb-2 border-b border-gray-50">
              <Database className="w-5 h-5 text-gray-500" />
              <h3 className="font-bold text-sm">Registry Cache Control</h3>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              If you have added custom interactions, tags, or updated team member status, you can wipe the browser local cache and restore original screens by triggering a full registry reset.
            </p>
          </div>
          <button
            onClick={() => {
              if (confirm('Are you sure you want to restore the registry to its initial high-fidelity state? This will wipe your custom interactions.')) {
                onResetData();
              }
            }}
            className="w-full mt-6 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 hover:text-red-800 font-bold text-xs tracking-wider uppercase py-3 rounded-xl transition-all border border-red-100"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Registry Data
          </button>
        </div>

        {/* System & Metadata Details */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4 md:col-span-2">
          <div className="flex items-center gap-2 text-gray-900 pb-2 border-b border-gray-50">
            <ShieldAlert className="w-5 h-5 text-gray-500" />
            <h3 className="font-bold text-sm">System Environment Insights</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-medium text-gray-500">
            <div className="p-3 bg-gray-50 rounded-xl space-y-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase block">Authenticated Client</span>
              <div className="flex items-center gap-1.5 text-gray-800 font-semibold truncate">
                <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span className="truncate">{userEmail}</span>
              </div>
            </div>
            <div className="p-3 bg-gray-50 rounded-xl space-y-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase block">System Runtime Locale</span>
              <div className="flex items-center gap-1.5 text-gray-800 font-semibold">
                <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span>UTC-07:00 (Pacific Time)</span>
              </div>
            </div>
            <div className="p-3 bg-gray-50 rounded-xl space-y-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase block">Session Ingress Route</span>
              <div className="flex items-center gap-1.5 text-gray-800 font-semibold">
                <Database className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span>Local Storage Buffer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
