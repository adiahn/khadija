import { useMemo } from 'react';
import { TrendingUp, Users, MessageSquare, Target, Calendar, BarChart3 } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title as ChartTitle
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Customer, FollowUp } from '../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  ChartTitle
);

interface AnalyticsProps {
  customers: Customer[];
  followUps: FollowUp[];
}

export default function Analytics({ customers, followUps }: AnalyticsProps) {
  const last7Days = useMemo(() => {
    const dates: string[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  }, []);

  const customersByStatus = useMemo(() => ({
    lead: customers.filter(c => c.status === 'lead').length,
    active: customers.filter(c => c.status === 'active').length,
    dormant: customers.filter(c => c.status === 'dormant').length
  }), [customers]);

  const followUpsByStatus = useMemo(() => ({
    pending: followUps.filter(f => f.status === 'pending').length,
    completed: followUps.filter(f => f.status === 'completed').length,
    missed: followUps.filter(f => f.status === 'missed').length
  }), [followUps]);

  const totalFollowUps = followUpsByStatus.pending + followUpsByStatus.completed + followUpsByStatus.missed;
  const completionRate = totalFollowUps > 0
    ? Math.round((followUpsByStatus.completed / totalFollowUps) * 100)
    : 0;

  const customersAddedLast7Days = useMemo(() => last7Days.map(date =>
    customers.filter(c => c.dateAdded === date).length
  ), [customers, last7Days]);

  const customerGrowthData = useMemo(() => ({
    labels: last7Days.map(date => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets: [
      {
        label: 'Customers Added',
        data: customersAddedLast7Days,
        fill: true,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#10b981',
        pointBorderColor: '#065f46'
      }
    ]
  }), [customersAddedLast7Days, last7Days]);

  const followUpPerformanceData = useMemo(() => ({
    labels: ['Pending', 'Completed', 'Missed'],
    datasets: [
      {
        label: 'Follow-Ups',
        data: [
          followUpsByStatus.pending,
          followUpsByStatus.completed,
          followUpsByStatus.missed
        ],
        backgroundColor: ['#f59e0b', '#10b981', '#f43f5e'],
        borderRadius: 12,
        barThickness: 40
      }
    ]
  }), [followUpsByStatus]);

  const customerDistributionData = useMemo(() => ({
    labels: ['Active', 'Lead', 'Dormant'],
    datasets: [
      {
        label: 'Customers',
        data: [
          customersByStatus.active,
          customersByStatus.lead,
          customersByStatus.dormant
        ],
        backgroundColor: ['#10b981', '#3b82f6', '#6b7280'],
        borderColor: ['#047857', '#1d4ed8', '#374151'],
        borderWidth: 1,
        hoverOffset: 12
      }
    ]
  }), [customersByStatus]);

  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          usePointStyle: true,
          boxWidth: 8,
          boxHeight: 8
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#fff',
        bodyColor: '#e2e8f0',
        padding: 12,
        cornerRadius: 8
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        },
        grid: {
          color: 'rgba(148, 163, 184, 0.2)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  }), []);

  const lineChartOptions = useMemo(() => ({
    ...chartOptions,
    plugins: {
      ...chartOptions.plugins,
      tooltip: {
        ...chartOptions.plugins.tooltip,
        callbacks: {
          label(context: any) {
            return `${context.dataset.label}: ${context.formattedValue}`;
          }
        }
      }
    }
  }), [chartOptions]);

  const engagementMetrics = useMemo(() => ({
    totalInteractions: customers.reduce((sum, c) => sum + c.interactions.length, 0),
    avgInteractionsPerCustomer: customers.length > 0
      ? Math.round((customers.reduce((sum, c) => sum + c.interactions.length, 0) / customers.length) * 10) / 10
      : 0,
    mostEngaged: [...customers].sort((a, b) => b.interactions.length - a.interactions.length)[0]
  }), [customers]);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Analytics & Insights</h1>
        <p className="text-slate-600">Track your business performance and customer engagement</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <h3 className="text-3xl font-bold mb-1">{customers.length}</h3>
          <p className="text-blue-100">Total Customers</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <MessageSquare className="w-8 h-8 opacity-80" />
            <Target className="w-5 h-5" />
          </div>
          <h3 className="text-3xl font-bold mb-1">{completionRate}%</h3>
          <p className="text-emerald-100">Follow-Up Completion</p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <BarChart3 className="w-8 h-8 opacity-80" />
            <Calendar className="w-5 h-5" />
          </div>
          <h3 className="text-3xl font-bold mb-1">{engagementMetrics.totalInteractions}</h3>
          <p className="text-amber-100">Total Interactions</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <h3 className="text-3xl font-bold mb-1">{engagementMetrics.avgInteractionsPerCustomer}</h3>
          <p className="text-purple-100">Avg. Interactions/Customer</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">Customer Growth (Last 7 Days)</h2>
          </div>
          <div className="h-72">
            <Line data={customerGrowthData} options={lineChartOptions} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Customer Distribution</h2>
          <div className="h-72">
            <Doughnut
              data={customerDistributionData}
              options={{
                ...chartOptions,
                cutout: '60%',
                plugins: {
                  ...chartOptions.plugins,
                  legend: {
                    ...chartOptions.plugins.legend,
                    position: 'bottom'
                  }
                }
              }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Follow-Up Performance</h2>
          <div className="h-72">
            <Bar data={followUpPerformanceData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Top Engaged Customer</h2>
          {engagementMetrics.mostEngaged ? (
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  {engagementMetrics.mostEngaged.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{engagementMetrics.mostEngaged.name}</h3>
                  <p className="text-sm text-slate-600">{engagementMetrics.mostEngaged.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-slate-600 mb-1">Total Interactions</p>
                  <p className="text-2xl font-bold text-slate-900">{engagementMetrics.mostEngaged.interactions.length}</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-slate-600 mb-1">Status</p>
                  <p className="text-2xl font-bold text-emerald-600 capitalize">{engagementMetrics.mostEngaged.status}</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-slate-500 text-center py-12">No customer data available</p>
          )}
        </div>
      </div>
    </div>
  );
}
