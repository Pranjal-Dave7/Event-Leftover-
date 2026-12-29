import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { api } from '../../services/api';
import { useAppState } from '../../context/AppStateContext';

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
    <div className="flex-1 flex flex-col justify-center py-4">
      <div className="mb-4 text-center">
        <h2 className="text-lg font-bold text-white">Create an Account</h2>
        <p className="text-xs text-slate-400">Join the leftover food network as a Donor or NGO</p>
      </div>

      {error && <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <Select
          label="I want to join as"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="donor">Donor (Caterer, Host, Organizer)</option>
          <option value="ngo">NGO (Food Rescue Team)</option>
        </Select>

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

        <Button type="submit" disabled={loading} className="mt-3">
          {loading ? 'Creating Account...' : 'Sign Up'}
        </Button>
      </form>

      <p className="text-xs text-center text-slate-400 mt-4">
        Already have an account?{' '}
        <Link to="/login" className="text-emerald-400 font-medium hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
