import React, { useState } from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

export function ClaimForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    pickup_name: "Rahul Verma",
    pickup_phone: "91 98765 00000",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-xs text-slate-300">
        Claiming this surplus locks the listing instantly for your organization
        and generates a 4-digit pickup OTP. Please provide the details of the
        volunteer designated for collection.
      </div>

      <Input
        label="Pickup Volunteer Name"
        value={form.pickup_name}
        onChange={(e) => setForm({ ...form, pickup_name: e.target.value })}
        required
      />

      <Input
        label="Pickup Volunteer Phone"
        value={form.pickup_phone}
        onChange={(e) => setForm({ ...form, pickup_phone: e.target.value })}
        required
      />

      <Button type="submit" disabled={loading} className="mt-2">
        {loading ? "Processing Claim..." : "Confirm Claim & Get OTP"}
      </Button>
    </form>
  );
}
