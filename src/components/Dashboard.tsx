import { Users, MessageSquare, TrendingUp, AlertCircle, Calendar } from 'lucide-react';
import { Customer, FollowUp } from '../types';

interface DashboardProps {
  customers: Customer[];
  followUps: FollowUp[];
}

export default function Dashboard({ customers, followUps }: DashboardProps) {
  const today = new Date().toISOString().split('T')[0];

  const stats = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status === 'active').length,
    leads: customers.filter(c => c.status === 'lead').length,
    dormantCustomers: customers.filter(c => c.status === 'dormant').length,
    pendingFollowUps: followUps.filter(f => f.status === 'pending').length,
    todayFollowUps: followUps.filter(f => f.scheduledDate === today && f.status === 'pending').length,
    completedThisWeek: followUps.filter(f => {
      if (!f.completedDate) return false;
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(f.completedDate) >= weekAgo && f.status === 'completed';
    }).length
  };

  const recentCustomers = [...customers]
    .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
    .slice(0, 5);

  const upcomingFollowUps = [...followUps]
    .filter(f => f.status === 'pending')
    .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
    .slice(0, 5);

  const getCustomerName = (customerId: string) => {
    return customers.find(c => c.id === customerId)?.name || 'Unknown';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
        <p className="text-slate-600">Welcome back! Here's what's happening with your business today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">Total</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-1">{stats.totalCustomers}</h3>
          <p className="text-sm text-slate-600">Total Customers</p>
          <div className="mt-3 text-xs text-slate-500">
            {stats.activeCustomers} active, {stats.leads} leads
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Pending</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-1">{stats.pendingFollowUps}</h3>
          <p className="text-sm text-slate-600">Pending Follow-Ups</p>
          <div className="mt-3 text-xs text-slate-500">
            {stats.todayFollowUps} scheduled for today
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
            <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded">This Week</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-1">{stats.completedThisWeek}</h3>
          <p className="text-sm text-slate-600">Completed Follow-Ups</p>
          <div className="mt-3 text-xs text-slate-500">
            Last 7 days activity
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-rose-600" />
            </div>
            <span className="text-xs font-medium text-rose-600 bg-rose-50 px-2 py-1 rounded">Attention</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-1">{stats.dormantCustomers}</h3>
          <p className="text-sm text-slate-600">Dormant Customers</p>
          <div className="mt-3 text-xs text-slate-500">
            Need re-engagement
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">Recent Customers</h2>
            <Users className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {recentCustomers.map((customer) => (
              <div key={customer.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                    {customer.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{customer.name}</p>
                    <p className="text-xs text-slate-500">{customer.email}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded ${
                  customer.status === 'active' ? 'bg-green-100 text-green-700' :
                  customer.status === 'lead' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {customer.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">Upcoming Follow-Ups</h2>
            <Calendar className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {upcomingFollowUps.map((followUp) => (
              <div key={followUp.id} className="p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <p className="font-medium text-slate-900">{getCustomerName(followUp.customerId)}</p>
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                    {formatDate(followUp.scheduledDate)}
                  </span>
                </div>
                <p className="text-sm text-slate-600 line-clamp-2">{followUp.message}</p>
                <span className={`inline-block mt-2 px-2 py-1 text-xs font-medium rounded ${
                  followUp.type === 'greeting' ? 'bg-purple-100 text-purple-700' :
                  followUp.type === 'reminder' ? 'bg-amber-100 text-amber-700' :
                  followUp.type === 'promotional' ? 'bg-pink-100 text-pink-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {followUp.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
