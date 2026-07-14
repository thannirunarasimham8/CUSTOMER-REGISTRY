import { Customer, Interaction, TeamMember } from '../types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CR-88920',
    name: 'Eleanor Vance',
    email: 'evance.design@example.com',
    phone: '+1 (555) 012-3456',
    tier: 'Platinum',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAm8D1yewzJhU3WEUjhUSEqwmoS2VhmPnahv71m7P6PcPvufX9Vg8cYyLxDT6WbPftwYl4TYVmiPD3PDQFpquTNfRlkiuqRq6sQ8_IWVvcYOOkqGcBczVWc7dhORQ_ZKrfO5gidvKwM6_WFUt39dNmFZ9YnNsM-ks9Hfdgpk_4_Mm5KLPp4raCcggqhDtppCCkQK5cFDFNP_BE9tQKZkCZHeJgy66-tYNixVZRT1o6XYPVyEh_X6DjlRg',
    location: 'San Francisco, CA',
    customerSince: 'Jan 2021',
    languages: ['English (Primary)', 'Spanish'],
    sentiment: 75,
    totalIssues: 42,
    resolutionRate: 92
  },
  {
    id: 'REG-88219',
    name: 'Julianne Davenport',
    email: 'jdavenport@example.com',
    phone: '+1 (555) 234-5678',
    tier: 'Gold',
    location: 'Chicago, IL',
    customerSince: 'Mar 2022',
    languages: ['English (Primary)'],
    sentiment: 60,
    totalIssues: 15,
    resolutionRate: 88
  },
  {
    id: 'REG-88102',
    name: 'Marcus Kinsley',
    email: 'mkinsley@example.com',
    phone: '+1 (555) 345-6789',
    tier: 'Standard',
    location: 'Austin, TX',
    customerSince: 'Jun 2023',
    languages: ['English (Primary)', 'German'],
    sentiment: 45,
    totalIssues: 8,
    resolutionRate: 75
  },
  {
    id: 'REG-87994',
    name: 'Elena Rodriguez',
    email: 'erodriguez@example.com',
    phone: '+1 (555) 456-7890',
    tier: 'Platinum',
    location: 'Miami, FL',
    customerSince: 'Sep 2020',
    languages: ['Spanish (Primary)', 'English'],
    sentiment: 90,
    totalIssues: 54,
    resolutionRate: 96
  },
  {
    id: 'REG-87901',
    name: 'Samuel Wright',
    email: 'swright@example.com',
    phone: '+1 (555) 567-8901',
    tier: 'Silver',
    location: 'Seattle, WA',
    customerSince: 'Dec 2021',
    languages: ['English (Primary)'],
    sentiment: 80,
    totalIssues: 21,
    resolutionRate: 90
  },
  {
    id: 'CR-9842',
    name: 'Eleanor Shellstrop',
    email: 'eshellstrop@example.com',
    phone: '+1 (555) 678-9012',
    tier: 'Standard',
    location: 'Phoenix, AZ',
    customerSince: 'Oct 2022',
    languages: ['English (Primary)'],
    sentiment: 70,
    totalIssues: 12,
    resolutionRate: 83
  },
  {
    id: 'CR-9843',
    name: 'Chidi Anagonye',
    email: 'canagonye@example.com',
    phone: '+1 (555) 789-0123',
    tier: 'Gold',
    location: 'Boston, MA',
    customerSince: 'Feb 2021',
    languages: ['French (Primary)', 'English'],
    sentiment: 50,
    totalIssues: 19,
    resolutionRate: 78
  },
  {
    id: 'CR-9844',
    name: 'Tahani Al-Jamil',
    email: 'taljamil@example.com',
    phone: '+1 (555) 890-1234',
    tier: 'Platinum',
    location: 'London, UK',
    customerSince: 'May 2020',
    languages: ['English (Primary)'],
    sentiment: 95,
    totalIssues: 33,
    resolutionRate: 100
  }
];

export const INITIAL_INTERACTIONS: Interaction[] = [
  // Julianne Davenport
  {
    id: 'INT-001',
    customerId: 'REG-88219',
    customerName: 'Julianne Davenport',
    customerInitials: 'JD',
    category: 'Billing Dispute',
    date: 'Oct 24, 2023',
    timestamp: '09:30 AM',
    status: 'Urgent',
    priority: 'High',
    description: 'Customer noticed a duplicate billing entry of $120.00 for their monthly enterprise registry subscription. Demanded immediate correction and explanation.',
    tags: ['billing', 'support', 'duplicate-charge']
  },
  // Marcus Kinsley
  {
    id: 'INT-002',
    customerId: 'REG-88102',
    customerName: 'Marcus Kinsley',
    customerInitials: 'MK',
    category: 'Technical Support',
    date: 'Oct 23, 2023',
    timestamp: '11:15 AM',
    status: 'Pending',
    priority: 'Med',
    description: 'Issues with loading the custom registry tables on older browser engines. Provided steps to clear indexedDB and check browser compatibility list.',
    tags: ['support', 'technical', 'browser-issue']
  },
  // Elena Rodriguez
  {
    id: 'INT-003',
    customerId: 'REG-87994',
    customerName: 'Elena Rodriguez',
    customerInitials: 'ER',
    category: 'Feedback',
    date: 'Oct 22, 2023',
    timestamp: '03:45 PM',
    status: 'Resolved',
    priority: 'Low',
    description: 'Expressed gratitude for the rapid response during their onboarding phase. Particularly praised the clean layout and responsive search filters.',
    tags: ['feedback', 'appreciation']
  },
  // Samuel Wright
  {
    id: 'INT-004',
    customerId: 'REG-87901',
    customerName: 'Samuel Wright',
    customerInitials: 'SW',
    category: 'General Inquiry',
    date: 'Oct 21, 2023',
    timestamp: '02:10 PM',
    status: 'Pending',
    priority: 'Med',
    description: 'Requested documentation regarding security standards, SSO compatibility, and custom data export filters.',
    tags: ['general', 'sso', 'documentation']
  },
  // Eleanor Vance Timeline
  {
    id: 'INT-005',
    customerId: 'CR-88920',
    customerName: 'Eleanor Vance',
    customerInitials: 'EV',
    category: 'Refund',
    date: 'Today',
    timestamp: 'Today, 10:45 AM',
    status: 'Resolved',
    priority: 'High',
    description: 'Successfully processed a partial refund of $45.00 for order #4592 due to late delivery. Customer expressed satisfaction with the resolution.',
    tags: ['refund', 'billing'],
    resolutionTime: '15m'
  },
  {
    id: 'INT-006',
    customerId: 'CR-88920',
    customerName: 'Eleanor Vance',
    customerInitials: 'EV',
    category: 'Product Inquiry',
    date: 'Oct 24, 2023',
    timestamp: 'Oct 24, 2023, 02:30 PM',
    status: 'Resolved',
    priority: 'Low',
    description: 'Inquired about the compatibility of the New Enterprise Module with their existing legacy setup. Referred to technical documentation.',
    tags: ['general', 'compatibility'],
    fileAttachment: 'Log_Oct24.pdf'
  },
  {
    id: 'INT-007',
    customerId: 'CR-88920',
    customerName: 'Eleanor Vance',
    customerInitials: 'EV',
    category: 'Technical Escalation',
    date: 'Oct 20, 2023',
    timestamp: 'Oct 20, 2023, 09:00 AM',
    status: 'Resolved',
    priority: 'High',
    description: 'System outage prevented login for 4 hours. Escalated to Level 2 Support. Issue was resolved via server-side patch.',
    tags: ['technical', 'escalation', 'outage'],
    resolutionTime: '4h 12m'
  },
  {
    id: 'INT-008',
    customerId: 'CR-88920',
    customerName: 'Eleanor Vance',
    customerInitials: 'EV',
    category: 'Onboarding Call',
    date: 'Oct 15, 2023',
    timestamp: 'Oct 15, 2023, 11:00 AM',
    status: 'Resolved',
    priority: 'Med',
    description: 'Completed initial walkthrough of the registry portal. Provided access keys for the administrator sub-account.',
    tags: ['onboarding', 'training']
  },
  // Dashboard entries
  {
    id: 'INT-009',
    customerId: 'CR-9842',
    customerName: 'Eleanor Shellstrop',
    customerInitials: 'ES',
    category: 'Billing Dispute',
    date: 'Oct 25, 2023',
    timestamp: '12:45 PM',
    status: 'Resolved',
    priority: 'High',
    description: 'Billing discrepancy in Q3 invoice where the team license limit was counted incorrectly. Resolved by issuing credits.',
    tags: ['billing', 'dispute']
  },
  {
    id: 'INT-010',
    customerId: 'CR-9843',
    customerName: 'Chidi Anagonye',
    customerInitials: 'CA',
    category: 'Technical Support',
    date: 'Oct 25, 2023',
    timestamp: '01:12 PM',
    status: 'Pending',
    priority: 'Med',
    description: 'Password reset lockout due to rapid unsuccessful attempts. Needs administrative intervention to release lock.',
    tags: ['support', 'password-lock']
  },
  {
    id: 'INT-011',
    customerId: 'CR-9844',
    customerName: 'Tahani Al-Jamil',
    customerInitials: 'General Inquiry',
    category: 'Technical Support',
    date: 'Oct 25, 2023',
    timestamp: '02:30 PM',
    status: 'Open',
    priority: 'High',
    description: 'Subscription upgrade request to enterprise unlimited slots. Demanded custom pricing sheet for review.',
    tags: ['upgrade', 'sales']
  }
];

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  { id: 'TM-1', name: 'Alex Rivera', status: 'On Call', avatar: 'AR' },
  { id: 'TM-2', name: 'Sarah Chen', status: 'Available', avatar: 'SC' },
  { id: 'TM-3', name: 'Marcus Todd', status: 'Away', avatar: 'MT' }
];
