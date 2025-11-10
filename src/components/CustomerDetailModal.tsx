import { X, Mail, Phone, MessageCircle, Calendar, Tag, Trash2, Edit } from 'lucide-react';
import { Customer, FollowUp } from '../types';
import { useState } from 'react';
import CustomerModal from './CustomerModal';

interface CustomerDetailModalProps {
  customer: Customer;
  followUps: FollowUp[];
  onClose: () => void;
  onUpdate: (updates: Partial<Customer>) => void;
  onDelete: () => void;
}

export default function CustomerDetailModal({
  customer,
  followUps,
  onClose,
  onUpdate,
  onDelete
}: CustomerDetailModalProps) {
  const [isEditMode, setIsEditMode] = useState(false);

  if (isEditMode) {
    return (
      <CustomerModal
        customer={customer}
        onClose={() => setIsEditMode(false)}
        onSave={(updatedCustomer) => {
          onUpdate(updatedCustomer);
          setIsEditMode(false);
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                {customer.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{customer.name}</h2>
                <span className={`inline-block mt-1 px-3 py-1 text-xs font-medium rounded-full ${
                  customer.status === 'active' ? 'bg-green-100 text-green-700' :
                  customer.status === 'lead' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {customer.status}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-slate-50 rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-3 text-slate-700">
              <Mail className="w-5 h-5 text-slate-400" />
              <span>{customer.email}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <Phone className="w-5 h-5 text-slate-400" />
              <span>{customer.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <MessageCircle className="w-5 h-5 text-slate-400" />
              <span>{customer.whatsappNumber}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <Calendar className="w-5 h-5 text-slate-400" />
              <span>Added: {new Date(customer.dateAdded).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <Calendar className="w-5 h-5 text-slate-400" />
              <span>Last Contact: {new Date(customer.lastContact).toLocaleDateString()}</span>
            </div>
          </div>

          {customer.tags.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {customer.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {customer.notes && (
            <div>
              <h3 className="text-sm font-medium text-slate-700 mb-2">Notes</h3>
              <p className="text-slate-600 bg-slate-50 p-4 rounded-lg">{customer.notes}</p>
            </div>
          )}

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Interaction History</h3>
            <div className="space-y-3">
              {customer.interactions.length > 0 ? (
                customer.interactions.map((interaction) => (
                  <div key={interaction.id} className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded ${
                        interaction.type === 'whatsapp' ? 'bg-green-100 text-green-700' :
                        interaction.type === 'call' ? 'bg-blue-100 text-blue-700' :
                        interaction.type === 'email' ? 'bg-purple-100 text-purple-700' :
                        interaction.type === 'meeting' ? 'bg-amber-100 text-amber-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {interaction.type}
                      </span>
                      <span className="text-xs text-slate-500">
                        {new Date(interaction.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{interaction.content}</p>
                  </div>
                ))
              ) : (
                <p className="text-slate-500 text-sm text-center py-4">No interactions recorded yet</p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Follow-Ups</h3>
            <div className="space-y-3">
              {followUps.length > 0 ? (
                followUps.map((followUp) => (
                  <div key={followUp.id} className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded ${
                        followUp.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        followUp.status === 'completed' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {followUp.status}
                      </span>
                      <span className="text-xs text-slate-500">
                        {new Date(followUp.scheduledDate).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{followUp.message}</p>
                  </div>
                ))
              ) : (
                <p className="text-slate-500 text-sm text-center py-4">No follow-ups scheduled</p>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <button
              onClick={() => setIsEditMode(true)}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium"
            >
              <Edit className="w-4 h-4" />
              Edit Customer
            </button>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to delete this customer? This action cannot be undone.')) {
                  onDelete();
                }
              }}
              className="px-6 py-3 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors font-medium"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
