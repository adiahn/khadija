import { useState } from 'react';
import { Lock, Mail, User, ArrowRightCircle } from 'lucide-react';

type AuthMode = 'login' | 'signup';

interface LoginPayload {
  email: string;
  password: string;
}

interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

interface AuthScreenProps {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onLogin: (payload: LoginPayload) => void;
  onSignup: (payload: SignupPayload) => void;
  errorMessage: string | null;
  hasExistingAccount: boolean;
}

export default function AuthScreen({
  mode,
  onModeChange,
  onLogin,
  onSignup,
  errorMessage,
  hasExistingAccount
}: AuthScreenProps) {
  const [loginData, setLoginData] = useState<LoginPayload>({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [localError, setLocalError] = useState<string | null>(null);

  const isLogin = mode === 'login';

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isLogin) {
      if (!loginData.email.trim() || !loginData.password.trim()) {
        setLocalError('Please enter your email and password.');
        return;
      }

      setLocalError(null);
      onLogin({ email: loginData.email.trim(), password: loginData.password });
      return;
    }

    if (!signupData.name.trim() || !signupData.email.trim() || !signupData.password.trim()) {
      setLocalError('All fields are required.');
      return;
    }

    if (signupData.password.length < 6) {
      setLocalError('Password must be at least 6 characters long.');
      return;
    }

    if (signupData.password !== signupData.confirmPassword) {
      setLocalError('Passwords do not match.');
      return;
    }

    setLocalError(null);
    onSignup({
      name: signupData.name.trim(),
      email: signupData.email.trim(),
      password: signupData.password
    });
  };

  const renderSwitchPrompt = () => {
    if (isLogin) {
      return (
        <p className="text-sm text-slate-400">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={() => onModeChange('signup')}
            className="text-emerald-400 hover:text-emerald-300 font-semibold"
          >
            Create one
          </button>
        </p>
      );
    }

    if (hasExistingAccount) {
      return (
        <p className="text-sm text-slate-400">
          Already registered?{' '}
          <button
            type="button"
            onClick={() => onModeChange('login')}
            className="text-emerald-400 hover:text-emerald-300 font-semibold"
          >
            Sign in
          </button>
        </p>
      );
    }

    return null;
  };

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 p-10 text-white flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-medium">
              <ArrowRightCircle className="w-4 h-4" />
              Welcome to KhadCRM
            </span>
            <h2 className="text-3xl font-bold mt-6">Build lasting customer relationships</h2>
            <p className="mt-3 text-emerald-50">
              Track follow-ups, nurture leads, and grow your business with an intuitive CRM tailored for modern
              entrepreneurs.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <MessageIcon />
              </div>
              <p className="text-sm text-emerald-50">
                Stay on top of every WhatsApp conversation with smart reminders.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <AnalyticsIcon />
              </div>
              <p className="text-sm text-emerald-50">
                Visualize your performance with real-time interactive analytics.
              </p>
            </div>
          </div>
        </div>

        <div className="p-8 lg:p-12 bg-slate-950 flex flex-col justify-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              {isLogin ? 'Sign in to your account' : 'Create your account'}
            </h1>
            <p className="text-slate-400 mb-8">
              {isLogin
                ? 'Access your dashboard to engage customers and track follow-ups.'
                : 'Start with a free account. We just need a few details to get you going.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    value={signupData.name}
                    onChange={(event) => setSignupData({ ...signupData, name: event.target.value })}
                    placeholder="Khadija Ibrahim"
                    className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="email"
                  value={isLogin ? loginData.email : signupData.email}
                  onChange={(event) =>
                    isLogin
                      ? setLoginData({ ...loginData, email: event.target.value })
                      : setSignupData({ ...signupData, email: event.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="password"
                  value={isLogin ? loginData.password : signupData.password}
                  onChange={(event) =>
                    isLogin
                      ? setLoginData({ ...loginData, password: event.target.value })
                      : setSignupData({ ...signupData, password: event.target.value })
                  }
                  placeholder="Enter at least 6 characters"
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="password"
                    value={signupData.confirmPassword}
                    onChange={(event) => setSignupData({ ...signupData, confirmPassword: event.target.value })}
                    placeholder="Retype your password"
                    className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}

            {(localError || errorMessage) && (
              <div className="bg-rose-500/10 border border-rose-500/40 text-rose-200 text-sm rounded-lg px-4 py-3">
                {localError || errorMessage}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-lg transition-colors shadow-lg shadow-emerald-500/30"
            >
              {isLogin ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <div className="mt-6">{renderSwitchPrompt()}</div>
        </div>
      </div>
    </div>
  );
}

function MessageIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 text-white"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function AnalyticsIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 text-white"
    >
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  );
}


