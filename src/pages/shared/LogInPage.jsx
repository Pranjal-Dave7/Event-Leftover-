import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { ErrorBanner, WarningBanner } from '../../components/ui/WarningBanner';
import { api } from '../../services/api';
import { useAppState } from '../../context/AppStateContext';
import { LogIn, Utensils } from 'lucide-react';

export function LogInPage() {
  const navigate = useNavigate();
  const { refreshData } = useAppState();
  const [email, setEmail] = useState('donor@campus.edu');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await api.signIn(email, password);
      await refreshData();
      if (user.role === 'donor') navigate('/donor/dashboard');
      else if (user.role === 'ngo') navigate('/ngo/feed');
      else if (user.role === 'admin') navigate('/admin/approvals');
      else navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-4 sm:py-8 space-y-5">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white shadow-[0_10px_24px_-10px_rgba(16,185,129,0.8)]">
          <Utensils className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-extrabold text-ink tracking-tight">Welcome Back</h2>
        <p className="text-xs text-slate-400">Log in to post surplus or claim food</p>
      </div>

      <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
        <ErrorBanner>{error}</ErrorBanner>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" disabled={loading} size="lg" className="mt-1">
            <LogIn className="w-4 h-4" />
            {loading ? 'Logging in...' : 'Log In'}
          </Button>
        </form>
      </div>

      <WarningBanner variant="info">
        <strong className="font-semibold">Quick demo access:</strong> Use the role selector in the top
        right header to jump between Donor, NGO, and Admin accounts without a password.
      </WarningBanner>

      <p className="text-xs text-center text-slate-400">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="text-emerald-400 font-bold hover:text-emerald-300">
          Sign up
        </Link>
      </p>
    </div>
  );
}
