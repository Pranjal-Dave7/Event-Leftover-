import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { api } from '../../services/api';
import { useAppState } from '../../context/AppStateContext';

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
    <div className="flex-1 flex flex-col justify-center py-4">
      <div className="mb-4 text-center">
        <h2 className="text-lg font-bold text-white">Welcome Back</h2>
        <p className="text-xs text-slate-400">Log in to post surplus or claim food</p>
      </div>

      {error && <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-3">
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

        <Button type="submit" disabled={loading} className="mt-3">
          {loading ? 'Logging in...' : 'Log In'}
        </Button>
      </form>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 mt-4 text-[11px] text-slate-400">
        <p className="font-semibold text-slate-300 mb-1">Quick Teammate Testing Hint:</p>
        <p>You can instantly switch accounts using the role selector dropdown in the top right header without entering passwords!</p>
      </div>

      <p className="text-xs text-center text-slate-400 mt-4">
        Don't have an account?{' '}
        <Link to="/signup" className="text-emerald-400 font-medium hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
