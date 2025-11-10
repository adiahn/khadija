import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { Customer, FollowUp } from '../types';

interface FollowUpModalProps {
  customers: Customer[];
  onClose: () => void;
  onSave: (followUp: Omit<FollowUp, 'id'>) => void;
}

export default function FollowUpModal({ customers, onClose, onSave }: FollowUpModalProps) {
  const [formData, setFormData] = useState({
    customerId: '',
    scheduledDate: '',
    message: '',
    type: 'follow-up' as FollowUp['type']
  });

  const today = useMemo(() => {
    const now = new Date();
    const offsetDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return offsetDate.toISOString().split('T')[0];
  }, []);

  const messageTemplates = {
    greeting: 'Hello! Thank you for connecting with us. We are excited to work with you!',
    reminder: 'Hi! This is a friendly reminder about our conversation. Please let us know if you have any questions.',
    promotional: 'Great news! We have exciting offers just for you. Check them out!',
    'follow-up': 'Hi! Just following up on our previous conversation. How can we help you further?'
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customerId || !formData.scheduledDate || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }

    const newFollowUp: Omit<FollowUp, 'id'> = {
      ...formData,
      status: 'pending'
    };

    onSave(newFollowUp);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Schedule Follow-Up</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Customer
            </label>
            <select
              required
              value={formData.customerId}
              onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">Select a customer</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name} - {customer.email}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Scheduled Date
              </label>
              <input
                type="date"
                required
                value={formData.scheduledDate}
                onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                min={today}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Message Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => {
                  const type = e.target.value as FollowUp['type'];
                  setFormData({
                    ...formData,
                    type,
                    message: messageTemplates[type]
                  });
                }}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="greeting">Greeting</option>
                <option value="reminder">Reminder</option>
                <option value="promotional">Promotional</option>
                <option value="follow-up">Follow-Up</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Message
            </label>
            <textarea
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={6}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Type your WhatsApp message here..."
            />
            <p className="mt-2 text-xs text-slate-500">
              This message will be sent via WhatsApp on the scheduled date
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium"
            >
              Schedule Follow-Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
