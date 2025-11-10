export type CustomerStatus = 'lead' | 'active' | 'dormant';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  status: CustomerStatus;
  dateAdded: string;
  lastContact: string;
  notes: string;
  tags: string[];
  interactions: Interaction[];
}

export interface Interaction {
  id: string;
  date: string;
  type: 'call' | 'whatsapp' | 'email' | 'meeting' | 'note';
  content: string;
}

export type FollowUpStatus = 'pending' | 'completed' | 'missed';

export interface FollowUp {
  id: string;
  customerId: string;
  scheduledDate: string;
  message: string;
  status: FollowUpStatus;
  completedDate?: string;
  type: 'greeting' | 'reminder' | 'promotional' | 'follow-up';
}
