import { LayoutDashboard, Users, MessageSquare, BarChart3 } from 'lucide-react';

type View = 'dashboard' | 'customers' | 'followups' | 'analytics';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'customers' as View, label: 'Customers', icon: Users },
    { id: 'followups' as View, label: 'Follow-Ups', icon: MessageSquare },
    { id: 'analytics' as View, label: 'Analytics', icon: BarChart3 }
  ];

  return (
    <aside className="w-full lg:w-64 bg-slate-900 text-white flex flex-col lg:h-screen lg:sticky lg:top-0">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg">KhadCRM</h1>
            <p className="text-xs text-slate-400">Khadija CRM</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-xs text-slate-400 mb-1">Need help?</p>
          <p className="text-sm font-medium">Contact Support</p>
        </div>
      </div>
    </aside>
  );
}
