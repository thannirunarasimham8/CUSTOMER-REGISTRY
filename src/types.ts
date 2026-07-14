export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: 'Platinum' | 'Gold' | 'Silver' | 'Standard';
  avatar?: string;
  location: string;
  customerSince: string;
  languages: string[];
  sentiment: number; // percentage e.g. 75
  totalIssues: number;
  resolutionRate: number; // percentage e.g. 92
}

export interface Interaction {
  id: string;
  customerId: string;
  customerName: string;
  customerInitials: string;
  category: 'Billing Dispute' | 'Technical Support' | 'Feedback' | 'General Inquiry' | 'Refund' | 'Product Inquiry' | 'Onboarding Call' | 'Technical Escalation';
  date: string;
  timestamp: string; // e.g. '12:45 PM' or 'Today, 10:45 AM'
  status: 'Urgent' | 'Pending' | 'Resolved' | 'Open';
  priority: 'Low' | 'Med' | 'High';
  description: string;
  tags: string[];
  resolutionTime?: string;
  fileAttachment?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  status: 'On Call' | 'Available' | 'Away';
  avatar: string; // initials
}

export type ActiveScreen = 'Dashboard' | 'Registry' | 'Customers' | 'Settings';
