import { useMemo, useState } from 'react';
import { Calendar, Plus, MessageCircle, Filter, CheckCircle, XCircle, Clock, Send } from 'lucide-react';
import { FollowUp, FollowUpStatus } from '../types';
import FollowUpModal from './FollowUpModal';

interface FollowUpSchedulerProps {
  customers: Customer[];
  followUps: FollowUp[];
  onAddFollowUp: (followUp: Omit<FollowUp, 'id'>) => void;
  onUpdateFollowUp: (id: string, updates: Partial<FollowUp>) => void;
  onDeleteFollowUp: (id: string) => void;
}

export default function FollowUpScheduler({
  customers,
  followUps,
  onAddFollowUp,
  onUpdateFollowUp,
  onDeleteFollowUp
}: FollowUpSchedulerProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | FollowUpStatus>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const today = useMemo(() => {
    const now = new Date();
    const offsetDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return offsetDate.toISOString().split('T')[0];
  }, []);

  const sanitizePhoneNumber = (value: string) => value.replace(/[^\d]/g, '');

  const filteredFollowUps = followUps
    .filter(f => filterStatus === 'all' || f.status === filterStatus)
    .sort((a, b) => {
      const isAToday = a.status === 'pending' && a.scheduledDate === today;
      const isBToday = b.status === 'pending' && b.scheduledDate === today;
      if (isAToday !== isBToday) {
        return isAToday ? -1 : 1;
      }
      const aDate = new Date(a.scheduledDate).getTime();
      const bDate = new Date(b.scheduledDate).getTime();
      return aDate - bDate;
    });

  const todayFollowUps = filteredFollowUps.filter(
    followUp => followUp.status === 'pending' && followUp.scheduledDate === today
  );
  const upcomingFollowUps = filteredFollowUps.filter(
    followUp => !(followUp.status === 'pending' && followUp.scheduledDate === today)
  );

  const getCustomerName = (customerId: string) => {
    return customers.find(c => c.id === customerId)?.name || 'Unknown Customer';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const markAsCompleted = (id: string) => {
    onUpdateFollowUp(id, {
      status: 'completed',
      completedDate: new Date().toISOString().split('T')[0]
    });
  };

  const markAsMissed = (id: string) => {
    onUpdateFollowUp(id, { status: 'missed' });
  };

  const sendFollowUp = (followUp: FollowUp) => {
    const customer = customers.find(c => c.id === followUp.customerId);
    if (!customer) {
      alert('Customer details not found for this follow-up.');
      return;
    }

    const sanitizedNumber = sanitizePhoneNumber(customer.whatsappNumber);
    if (!sanitizedNumber) {
      alert('A valid WhatsApp number is required to send this message.');
      return;
    }

    const whatsappUrl = `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(followUp.message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">WhatsApp Follow-Ups</h1>
            <p className="text-slate-600">Schedule and manage customer follow-up messages</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/30"
          >
            <Plus className="w-5 h-5" />
            Schedule Follow-Up
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterStatus('all')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'all'
                ? 'bg-emerald-500 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            All
          </button>
          <button
            onClick={() => setFilterStatus('pending')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'pending'
                ? 'bg-amber-500 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Clock className="w-4 h-4" />
            Pending
          </button>
          <button
            onClick={() => setFilterStatus('completed')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'completed'
                ? 'bg-green-500 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            Completed
          </button>
          <button
            onClick={() => setFilterStatus('missed')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'missed'
                ? 'bg-rose-500 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <XCircle className="w-4 h-4" />
            Missed
          </button>
        </div>
      </div>

      {todayFollowUps.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Due Today</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {todayFollowUps.map((followUp) => (
              <div
                key={followUp.id}
                className="bg-white rounded-xl shadow-sm border border-emerald-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{getCustomerName(followUp.customerId)}</h3>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-600">{formatDate(followUp.scheduledDate)}</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-amber-100 text-amber-700">
                    {followUp.status}
                  </span>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-700">{followUp.message}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <span className={`px-2 py-1 text-xs font-medium rounded ${
                    followUp.type === 'greeting' ? 'bg-purple-100 text-purple-700' :
                    followUp.type === 'reminder' ? 'bg-amber-100 text-amber-700' :
                    followUp.type === 'promotional' ? 'bg-pink-100 text-pink-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {followUp.type}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => sendFollowUp(followUp)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-colors text-sm font-medium"
                    >
                      <Send className="w-4 h-4" />
                      Send
                    </button>
                    <button
                      onClick={() => markAsCompleted(followUp.id)}
                      className="px-3 py-1.5 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors text-sm font-medium"
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => markAsMissed(followUp.id)}
                      className="px-3 py-1.5 bg-rose-100 text-rose-700 rounded hover:bg-rose-200 transition-colors text-sm font-medium"
                    >
                      Miss
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {upcomingFollowUps.map((followUp) => (
          <div
            key={followUp.id}
            className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900 mb-1">{getCustomerName(followUp.customerId)}</h3>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-600">{formatDate(followUp.scheduledDate)}</span>
                </div>
              </div>
              <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                followUp.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                followUp.status === 'completed' ? 'bg-green-100 text-green-700' :
                'bg-rose-100 text-rose-700'
              }`}>
                {followUp.status}
              </span>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 mb-4">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700">{followUp.message}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className={`px-2 py-1 text-xs font-medium rounded ${
                followUp.type === 'greeting' ? 'bg-purple-100 text-purple-700' :
                followUp.type === 'reminder' ? 'bg-amber-100 text-amber-700' :
                followUp.type === 'promotional' ? 'bg-pink-100 text-pink-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {followUp.type}
              </span>

              {followUp.status === 'pending' && (
                <div className="flex flex-wrap gap-2">
                  {followUp.status === 'pending' && followUp.scheduledDate <= today && (
                    <button
                      onClick={() => sendFollowUp(followUp)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-colors text-sm font-medium"
                    >
                      <Send className="w-4 h-4" />
                      Send
                    </button>
                  )}
                  <button
                    onClick={() => markAsCompleted(followUp.id)}
                    className="px-3 py-1.5 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors text-sm font-medium"
                  >
                    Complete
                  </button>
                  <button
                    onClick={() => markAsMissed(followUp.id)}
                    className="px-3 py-1.5 bg-rose-100 text-rose-700 rounded hover:bg-rose-200 transition-colors text-sm font-medium"
                  >
                    Miss
                  </button>
                </div>
              )}

              {followUp.status === 'completed' && followUp.completedDate && (
                <span className="text-xs text-slate-500">
                  Completed on {new Date(followUp.completedDate).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredFollowUps.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-2">No follow-ups found</h3>
          <p className="text-slate-600">
            {filterStatus === 'all'
              ? 'Schedule your first follow-up to get started'
              : `No ${filterStatus} follow-ups at the moment`
            }
          </p>
        </div>
      )}

      {isAddModalOpen && (
        <FollowUpModal
          customers={customers}
          onClose={() => setIsAddModalOpen(false)}
          onSave={onAddFollowUp}
        />
      )}
    </div>
  );
}
