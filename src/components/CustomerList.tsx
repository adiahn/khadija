import { useState } from 'react';
import { Search, Plus, Mail, Phone, MessageCircle, Calendar, Tag, X } from 'lucide-react';
import { Customer, FollowUp } from '../types';
import CustomerModal from './CustomerModal';
import CustomerDetailModal from './CustomerDetailModal';

interface CustomerListProps {
  customers: Customer[];
  onAddCustomer: (customer: Omit<Customer, 'id'>) => void;
  onUpdateCustomer: (id: string, updates: Partial<Customer>) => void;
  onDeleteCustomer: (id: string) => void;
  followUps: FollowUp[];
}

export default function CustomerList({
  customers,
  onAddCustomer,
  onUpdateCustomer,
  onDeleteCustomer,
  followUps
}: CustomerListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'lead' | 'active' | 'dormant'>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.phone.includes(searchQuery);
    const matchesFilter = filterStatus === 'all' || customer.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getCustomerFollowUps = (customerId: string) => {
    return followUps.filter(f => f.customerId === customerId);
  };

  const getPendingFollowUpsCount = (customerId: string) => {
    return followUps.filter(f => f.customerId === customerId && f.status === 'pending').length;
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Customers</h1>
            <p className="text-slate-600">Manage your customer relationships and contact information</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/30"
          >
            <Plus className="w-5 h-5" />
            Add Customer
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search customers by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-2">
            {(['all', 'lead', 'active', 'dormant'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                  filterStatus === status
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCustomers.map((customer) => {
          const pendingCount = getPendingFollowUpsCount(customer.id);
          return (
            <div
              key={customer.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all cursor-pointer"
              onClick={() => setSelectedCustomer(customer)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {customer.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{customer.name}</h3>
                    <p className="text-sm text-slate-500">Added {new Date(customer.dateAdded).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                  customer.status === 'active' ? 'bg-green-100 text-green-700' :
                  customer.status === 'lead' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {customer.status}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="w-4 h-4" />
                  <span>{customer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Phone className="w-4 h-4" />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MessageCircle className="w-4 h-4" />
                  <span>{customer.whatsappNumber}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Calendar className="w-4 h-4" />
                  <span>Last contact: {new Date(customer.lastContact).toLocaleDateString()}</span>
                </div>
              </div>

              {customer.tags.length > 0 && (
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  <Tag className="w-4 h-4 text-slate-400" />
                  {customer.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {pendingCount > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2 text-sm text-emerald-600 font-medium">
                    <MessageCircle className="w-4 h-4" />
                    <span>{pendingCount} pending follow-up{pendingCount > 1 ? 's' : ''}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-2">No customers found</h3>
          <p className="text-slate-600">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {isAddModalOpen && (
        <CustomerModal
          onClose={() => setIsAddModalOpen(false)}
          onSave={onAddCustomer}
        />
      )}

      {selectedCustomer && (
        <CustomerDetailModal
          customer={selectedCustomer}
          followUps={getCustomerFollowUps(selectedCustomer.id)}
          onClose={() => setSelectedCustomer(null)}
          onUpdate={(updates) => {
            onUpdateCustomer(selectedCustomer.id, updates);
            setSelectedCustomer(null);
          }}
          onDelete={() => {
            onDeleteCustomer(selectedCustomer.id);
            setSelectedCustomer(null);
          }}
        />
      )}
    </div>
  );
}
