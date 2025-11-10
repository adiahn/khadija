import { useEffect, useState } from 'react';
import Dashboard from './components/Dashboard';
import CustomerList from './components/CustomerList';
import FollowUpScheduler from './components/FollowUpScheduler';
import Analytics from './components/Analytics';
import Sidebar from './components/Sidebar';
import AuthScreen from './components/AuthScreen';
import { Customer, FollowUp } from './types';
import { mockCustomers, mockFollowUps } from './data/mockData';

const CUSTOMERS_STORAGE_KEY = 'khadcrm_customers';
const FOLLOWUPS_STORAGE_KEY = 'khadcrm_followups';
const USER_ACCOUNT_STORAGE_KEY = 'khadcrm_account';
const USER_SESSION_STORAGE_KEY = 'khadcrm_session';

const loadFromStorage = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const storedValue = window.localStorage.getItem(key);
    if (storedValue) {
      return JSON.parse(storedValue) as T;
    }
  } catch (error) {
    console.warn(`Failed to parse local storage value for ${key}`, error);
  }

  return fallback;
};

type View = 'dashboard' | 'customers' | 'followups' | 'analytics';
type AuthMode = 'login' | 'signup';

interface StoredAccount {
  id: string;
  name: string;
  email: string;
  password: string;
}

interface SessionUser {
  id: string;
  name: string;
  email: string;
  loggedInAt: string;
}

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [authError, setAuthError] = useState<string | null>(null);
  const [registeredAccount, setRegisteredAccount] = useState<StoredAccount | null>(() =>
    loadFromStorage<StoredAccount | null>(USER_ACCOUNT_STORAGE_KEY, null)
  );
  const [currentUser, setCurrentUser] = useState<SessionUser | null>(() =>
    loadFromStorage<SessionUser | null>(USER_SESSION_STORAGE_KEY, null)
  );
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

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (registeredAccount) {
      window.localStorage.setItem(USER_ACCOUNT_STORAGE_KEY, JSON.stringify(registeredAccount));
    } else {
      window.localStorage.removeItem(USER_ACCOUNT_STORAGE_KEY);
    }
  }, [registeredAccount]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (currentUser) {
      window.localStorage.setItem(USER_SESSION_STORAGE_KEY, JSON.stringify(currentUser));
    } else {
      window.localStorage.removeItem(USER_SESSION_STORAGE_KEY);
    }
  }, [currentUser]);

  useEffect(() => {
    if (!registeredAccount) {
      setAuthMode('signup');
    }
  }, [registeredAccount]);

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

  const handleLogin = (credentials: { email: string; password: string }) => {
    if (!registeredAccount) {
      setAuthError('No account found. Please create an account first.');
      setAuthMode('signup');
      return;
    }

    const emailMatches = registeredAccount.email.trim().toLowerCase() === credentials.email.trim().toLowerCase();
    const passwordMatches = registeredAccount.password === credentials.password;

    if (!emailMatches || !passwordMatches) {
      setAuthError('Invalid email or password. Please try again.');
      return;
    }

    const session: SessionUser = {
      id: registeredAccount.id,
      name: registeredAccount.name,
      email: registeredAccount.email,
      loggedInAt: new Date().toISOString()
    };

    setCurrentUser(session);
    setAuthError(null);
  };

  const handleSignup = (account: { name: string; email: string; password: string }) => {
    const trimmedEmail = account.email.trim().toLowerCase();
    if (!trimmedEmail || !account.password || !account.name.trim()) {
      setAuthError('All fields are required.');
      return;
    }

    const newAccount: StoredAccount = {
      id: `user-${Date.now()}`,
      name: account.name.trim(),
      email: trimmedEmail,
      password: account.password
    };

    setRegisteredAccount(newAccount);

    const session: SessionUser = {
      id: newAccount.id,
      name: newAccount.name,
      email: newAccount.email,
      loggedInAt: new Date().toISOString()
    };

    setCurrentUser(session);
    setAuthMode('login');
    setAuthError(null);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthError(null);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full">
          <AuthScreen
            mode={authMode}
            onModeChange={(mode) => {
              setAuthMode(mode);
              setAuthError(null);
            }}
            onLogin={handleLogin}
            onSignup={handleSignup}
            errorMessage={authError}
            hasExistingAccount={Boolean(registeredAccount)}
          />
        </div>
      </div>
    );
  }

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
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        userName={currentUser.name}
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-auto">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
