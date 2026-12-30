import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { ErrorBanner } from '../../components/ui/WarningBanner';
import { api } from '../../services/api';
import { useAppState } from '../../context/AppStateContext';
import { Utensils, HeartHandshake, Check, UserPlus } from 'lucide-react';

const ROLES = [
  {
    value: 'donor',
    title: 'Donor',
    desc: 'Caterers, hosts & event organizers posting surplus',
    icon: Utensils
  },
  {
    value: 'ngo',
    title: 'NGO / Volunteer',
    desc: 'Food rescue teams claiming and collecting food',
    icon: HeartHandshake
  }
];

export function SignUpPage() {
  const navigate = useNavigate();
  const { refreshData } = useAppState();
  const [form, setForm] = useState({
    email: '',
    password: '',
    role: 'donor',
    name: '',
    organization: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.signUp(form);
      await refreshData();
      if (form.role === 'donor') navigate('/donor/dashboard');
      else navigate('/ngo/feed');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-4 sm:py-8 space-y-5">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-extrabold text-ink tracking-tight">Create an Account</h2>
        <p className="text-xs text-slate-400">Join the leftover food network</p>
      </div>

      <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-5">
        <ErrorBanner>{error}</ErrorBanner>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-300">I want to join as</span>
            <div className="grid grid-cols-2 gap-2.5">
              {ROLES.map(({ value, title, desc, icon: Icon }) => {
                const selected = form.role === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setForm({ ...form, role: value })}
                    aria-pressed={selected}
                    className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
                      selected
                        ? 'bg-emerald-500/10 border-emerald-500/50 shadow-[0_0_24px_-12px_rgba(16,185,129,0.8)]'
                        : 'bg-canvas/70 border-hairline hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Icon className={`w-4 h-4 ${selected ? 'text-emerald-400' : 'text-slate-400'}`} />
                      {selected && (
                        <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-ink">{title}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">{desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <Input
            label="Full Name"
            placeholder="Jane Doe"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <Input
            label="Organization / College / Host"
            placeholder="University Dining or Hope Foundation"
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+1 555-0192"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="user@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <Button type="submit" disabled={loading} size="lg" className="mt-1">
            <UserPlus className="w-4 h-4" />
            {loading ? 'Creating Account...' : 'Sign Up'}
          </Button>
        </form>
      </div>

      <p className="text-xs text-center text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="text-emerald-400 font-bold hover:text-emerald-300">
          Log in
        </Link>
      </p>
    </div>
  );
}
