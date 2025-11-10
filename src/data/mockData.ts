import { Customer, FollowUp } from '../types';

export const mockCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'Chioma Okonkwo',
    email: 'chioma@example.com',
    phone: '+234 803 456 7890',
    whatsappNumber: '+234 803 456 7890',
    status: 'active',
    dateAdded: '2025-01-15',
    lastContact: '2025-11-02',
    notes: 'Interested in bulk orders. Prefers morning calls.',
    tags: ['wholesale', 'premium'],
    interactions: [
      {
        id: 'int-1',
        date: '2025-11-02',
        type: 'whatsapp',
        content: 'Sent pricing information for bulk order'
      },
      {
        id: 'int-2',
        date: '2025-10-28',
        type: 'call',
        content: 'Discussed product specifications and delivery timeline'
      }
    ]
  },
  {
    id: 'cust-2',
    name: 'Ahmed Ibrahim',
    email: 'ahmed.ibrahim@example.com',
    phone: '+234 810 234 5678',
    whatsappNumber: '+234 810 234 5678',
    status: 'lead',
    dateAdded: '2025-10-28',
    lastContact: '2025-10-30',
    notes: 'Found us through Instagram. Interested in monthly subscription.',
    tags: ['social-media', 'potential'],
    interactions: [
      {
        id: 'int-3',
        date: '2025-10-30',
        type: 'whatsapp',
        content: 'Sent welcome message and product catalog'
      }
    ]
  },
  {
    id: 'cust-3',
    name: 'Grace Nwankwo',
    email: 'grace.n@example.com',
    phone: '+234 806 789 0123',
    whatsappNumber: '+234 806 789 0123',
    status: 'active',
    dateAdded: '2025-02-10',
    lastContact: '2025-11-01',
    notes: 'Regular customer. Birthday: March 15th',
    tags: ['loyal', 'retail'],
    interactions: [
      {
        id: 'int-4',
        date: '2025-11-01',
        type: 'whatsapp',
        content: 'Follow-up on recent purchase - very satisfied'
      },
      {
        id: 'int-5',
        date: '2025-10-25',
        type: 'meeting',
        content: 'In-store visit for product demo'
      },
      {
        id: 'int-6',
        date: '2025-10-15',
        type: 'email',
        content: 'Sent monthly newsletter and special offers'
      }
    ]
  },
  {
    id: 'cust-4',
    name: 'Emeka Eze',
    email: 'emeka.eze@business.com',
    phone: '+234 813 567 8901',
    whatsappNumber: '+234 813 567 8901',
    status: 'dormant',
    dateAdded: '2025-03-20',
    lastContact: '2025-08-15',
    notes: 'Has not responded to last 3 follow-ups. Try re-engagement campaign.',
    tags: ['wholesale', 'needs-attention'],
    interactions: [
      {
        id: 'int-7',
        date: '2025-08-15',
        type: 'whatsapp',
        content: 'Follow-up message - no response'
      },
      {
        id: 'int-8',
        date: '2025-07-10',
        type: 'email',
        content: 'Sent re-engagement offer'
      }
    ]
  },
  {
    id: 'cust-5',
    name: 'Fatima Mohammed',
    email: 'fatima.m@example.com',
    phone: '+234 809 345 6789',
    whatsappNumber: '+234 809 345 6789',
    status: 'active',
    dateAdded: '2025-04-05',
    lastContact: '2025-11-04',
    notes: 'VIP customer. Always prompt with payments.',
    tags: ['vip', 'wholesale'],
    interactions: [
      {
        id: 'int-9',
        date: '2025-11-04',
        type: 'whatsapp',
        content: 'Confirmed delivery for next week'
      },
      {
        id: 'int-10',
        date: '2025-11-03',
        type: 'call',
        content: 'Discussed new product line availability'
      }
    ]
  },
  {
    id: 'cust-6',
    name: 'Tunde Adebayo',
    email: 'tunde.adebayo@example.com',
    phone: '+234 807 890 1234',
    whatsappNumber: '+234 807 890 1234',
    status: 'lead',
    dateAdded: '2025-11-01',
    lastContact: '2025-11-01',
    notes: 'Referred by Chioma. Interested in similar bulk orders.',
    tags: ['referral', 'hot-lead'],
    interactions: [
      {
        id: 'int-11',
        date: '2025-11-01',
        type: 'whatsapp',
        content: 'Initial contact - sent introduction and pricing'
      }
    ]
  }
];

export const mockFollowUps: FollowUp[] = [
  {
    id: 'follow-1',
    customerId: 'cust-1',
    scheduledDate: '2025-11-06',
    message: 'Hi Chioma! Just following up on your bulk order inquiry. Do you have any questions about the pricing we discussed?',
    status: 'pending',
    type: 'follow-up'
  },
  {
    id: 'follow-2',
    customerId: 'cust-2',
    scheduledDate: '2025-11-05',
    message: 'Hello Ahmed! Hope you are doing well. Would you like to schedule a call to discuss our monthly subscription plans?',
    status: 'pending',
    type: 'follow-up'
  },
  {
    id: 'follow-3',
    customerId: 'cust-3',
    scheduledDate: '2025-11-08',
    message: 'Hi Grace! Thank you for being such a loyal customer. Check out our latest arrivals! 🎉',
    status: 'pending',
    type: 'promotional'
  },
  {
    id: 'follow-4',
    customerId: 'cust-4',
    scheduledDate: '2025-11-05',
    message: 'Hi Emeka! We have not heard from you in a while. We would love to have you back! Special discount attached.',
    status: 'pending',
    type: 'promotional'
  },
  {
    id: 'follow-5',
    customerId: 'cust-5',
    scheduledDate: '2025-11-04',
    message: 'Hello Fatima! Your order is ready for delivery. Please confirm your preferred delivery date.',
    status: 'completed',
    completedDate: '2025-11-04',
    type: 'reminder'
  },
  {
    id: 'follow-6',
    customerId: 'cust-6',
    scheduledDate: '2025-11-06',
    message: 'Hi Tunde! Thank you for your interest. Would you like to schedule a call to discuss your requirements in detail?',
    status: 'pending',
    type: 'follow-up'
  },
  {
    id: 'follow-7',
    customerId: 'cust-1',
    scheduledDate: '2025-10-30',
    message: 'Hi Chioma! Checking in to see if you received our pricing proposal. Looking forward to working with you!',
    status: 'completed',
    completedDate: '2025-10-30',
    type: 'follow-up'
  },
  {
    id: 'follow-8',
    customerId: 'cust-3',
    scheduledDate: '2025-10-25',
    message: 'Hello Grace! Thank you for visiting us today. Here is the product information we discussed.',
    status: 'completed',
    completedDate: '2025-10-25',
    type: 'follow-up'
  },
  {
    id: 'follow-9',
    customerId: 'cust-4',
    scheduledDate: '2025-10-20',
    message: 'Hi Emeka! Just checking in. How can we better serve you?',
    status: 'missed',
    type: 'follow-up'
  }
];
