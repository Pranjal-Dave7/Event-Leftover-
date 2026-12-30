import React, { useState } from 'react';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { STORAGE_TYPES } from '../../utils/constants';
import { Sparkles, Clock, MapPin } from 'lucide-react';

function toLocalInput(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

export function ListingForm({ initialValues, onSubmit, submitButtonText = 'Run AI & Safety Check' }) {
  const [form, setForm] = useState({
    item: initialValues?.item || '',
    quantity: initialValues?.quantity || '30',
    unit: initialValues?.unit || 'servings',
    diet: initialValues?.diet || 'veg',
    prepared_at: initialValues?.prepared_at
      ? toLocalInput(new Date(initialValues.prepared_at))
      : toLocalInput(new Date(Date.now() - 30 * 60 * 1000)),
    storage: initialValues?.storage || 'room-temp',
    pickup_by: initialValues?.pickup_by
      ? toLocalInput(new Date(initialValues.pickup_by))
      : toLocalInput(new Date(Date.now() + 2 * 60 * 60 * 1000)),
    address: initialValues?.address || 'Student Union Building, Room 102',
    notes: initialValues?.notes || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      prepared_at: new Date(form.prepared_at).toISOString(),
      pickup_by: new Date(form.pickup_by).toISOString()
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <section className="surface-panel rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-ink">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          What are you donating?
        </div>

        <Input
          label="Food Item Title"
          name="item"
          placeholder="e.g. Vegetable Biryani & Dal"
          value={form.item}
          onChange={handleChange}
          required
        />

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Quantity"
            name="quantity"
            type="number"
            min="1"
            value={form.quantity}
            onChange={handleChange}
            required
          />
          <Select label="Unit" name="unit" value={form.unit} onChange={handleChange}>
            <option value="servings">Servings</option>
            <option value="portions">Portions</option>
            <option value="boxes">Boxes</option>
            <option value="kg">Kilograms</option>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Select label="Diet Type" name="diet" value={form.diet} onChange={handleChange}>
            <option value="veg">Vegetarian</option>
            <option value="non-veg">Non-Vegetarian</option>
          </Select>
          <Select label="Storage Method" name="storage" value={form.storage} onChange={handleChange}>
            {STORAGE_TYPES.map((s) => (
              <option key={s.value} value={s.value} title={s.label}>
                {s.short}
              </option>
            ))}
          </Select>
        </div>
      </section>

      <section className="surface-panel rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-ink">
          <Clock className="w-4 h-4 text-emerald-400" />
          Timing &amp; freshness
        </div>
        <p className="text-[11px] text-slate-400 -mt-2 leading-relaxed">
          Effective expiry is the earlier of your pickup-by time and the storage safety limit.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Time Prepared"
            name="prepared_at"
            type="datetime-local"
            value={form.prepared_at}
            onChange={handleChange}
            required
          />
          <Input
            label="Pickup-By Time"
            name="pickup_by"
            type="datetime-local"
            value={form.pickup_by}
            onChange={handleChange}
            required
          />
        </div>
      </section>

      <section className="surface-panel rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-ink">
          <MapPin className="w-4 h-4 text-emerald-400" />
          Pickup location
        </div>

        <Input
          label="Pickup Address & Location"
          name="address"
          placeholder="e.g. Student Union Building, Room 102"
          value={form.address}
          onChange={handleChange}
          required
        />

        <Textarea
          label="Optional Notes for NGOs"
          name="notes"
          placeholder="Any allergen information or container instructions..."
          value={form.notes}
          onChange={handleChange}
        />
      </section>

      <Button type="submit" size="lg">
        <Sparkles className="w-4 h-4" />
        {submitButtonText}
      </Button>
    </form>
  );
}
