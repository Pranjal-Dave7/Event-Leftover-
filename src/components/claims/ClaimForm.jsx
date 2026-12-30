import React, { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { WarningBanner } from '../ui/WarningBanner';
import { KeyRound } from 'lucide-react';

export function ClaimForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    pickup_name: 'David Miller',
    pickup_phone: '+1 555-4321'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <WarningBanner variant="info">
        Claiming locks this listing instantly for your organization and generates a 4-digit pickup
        OTP. Enter the details of the volunteer collecting the food.
      </WarningBanner>

      <Input
        label="Pickup Volunteer Name"
        placeholder="Full name"
        value={form.pickup_name}
        onChange={(e) => setForm({ ...form, pickup_name: e.target.value })}
        required
      />

      <Input
        label="Pickup Volunteer Phone"
        type="tel"
        placeholder="+1 555-0000"
        value={form.pickup_phone}
        onChange={(e) => setForm({ ...form, pickup_phone: e.target.value })}
        required
      />

      <Button type="submit" disabled={loading} className="mt-2">
        <KeyRound className="w-4 h-4" />
        {loading ? 'Processing Claim...' : 'Confirm Claim & Get OTP'}
      </Button>
    </form>
  );
}
