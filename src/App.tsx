import { useEffect, useState } from 'react';
import Dashboard from './components/Dashboard';
import CustomerList from './components/CustomerList';
import FollowUpScheduler from './components/FollowUpScheduler';
import Analytics from './components/Analytics';
import Sidebar from './components/Sidebar';
import { Customer, FollowUp } from './types';
import { mockCustomers, mockFollowUps } from './data/mockData';

const CUSTOMERS_STORAGE_KEY = 'khadcrm_customers';
const FOLLOWUPS_STORAGE_KEY = 'khadcrm_followups';

const loadFromStorage = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const storedValue = window.localStorage.getItem(key);
    if (storedValue) {
      const parsedValue = JSON.parse(storedValue) as T;
      if (Array.isArray(parsedValue)) {
        return parsedValue;
      }
    }
  } catch (error) {
    console.warn(`Failed to parse local storage value for ${key}`, error);
  }

  return fallback;
};

type View = 'dashboard' | 'customers' | 'followups' | 'analytics';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [customers, setCustomers] = useState<Customer[]>(() =>
    loadFromStorage(CUSTOMERS_STORAGE_KEY, mockCustomers)
  );
  const [followUps, setFollowUps] = useState<FollowUp[]>(() =>
    loadFromStorage(FOLLOWUPS_STORAGE_KEY, mockFollowUps)
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(FOLLOWUPS_STORAGE_KEY, JSON.stringify(followUps));
  }, [followUps]);

  const handleAddCustomer = (customer: Omit<Customer, 'id'>) => {
    const newCustomer: Customer = {
      ...customer,
      id: `cust-${Date.now()}`
    };
    setCustomers(prev => [...prev, newCustomer]);
  };

  const handleUpdateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers(prev => prev.map(c => (c.id === id ? { ...c, ...updates } : c)));
  };

  const handleDeleteCustomer = (id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
    setFollowUps(prev => prev.filter(f => f.customerId !== id));
  };

  const handleAddFollowUp = (followUp: Omit<FollowUp, 'id'>) => {
    const newFollowUp: FollowUp = {
      ...followUp,
      id: `follow-${Date.now()}`
    };
    setFollowUps(prev => [...prev, newFollowUp]);
  };

  const handleUpdateFollowUp = (id: string, updates: Partial<FollowUp>) => {
    setFollowUps(prev => prev.map(f => (f.id === id ? { ...f, ...updates } : f)));
  };

  const handleDeleteFollowUp = (id: string) => {
    setFollowUps(prev => prev.filter(f => f.id !== id));
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard customers={customers} followUps={followUps} />;
      case 'customers':
        return (
          <CustomerList
            customers={customers}
            onAddCustomer={handleAddCustomer}
            onUpdateCustomer={handleUpdateCustomer}
            onDeleteCustomer={handleDeleteCustomer}
            followUps={followUps}
          />
        );
      case 'followups':
        return (
          <FollowUpScheduler
            customers={customers}
            followUps={followUps}
            onAddFollowUp={handleAddFollowUp}
            onUpdateFollowUp={handleUpdateFollowUp}
            onDeleteFollowUp={handleDeleteFollowUp}
          />
        );
      case 'analytics':
        return <Analytics customers={customers} followUps={followUps} />;
      default:
        return <Dashboard customers={customers} followUps={followUps} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <main className="flex-1 overflow-auto">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
