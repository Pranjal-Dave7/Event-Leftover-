import React, { useState } from 'react';
import { COMMON_TAGS } from '../../utils/constants';
import { Tag, Plus, X, Check } from 'lucide-react';

export function TagEditor({ tags, onChange }) {
  const [customTag, setCustomTag] = useState('');

  const toggleTag = (tag) => {
    if (tags.includes(tag)) {
      onChange(tags.filter((t) => t !== tag));
    } else {
      onChange([...tags, tag]);
    }
  };

  const addCustomTag = (e) => {
    e.preventDefault();
    if (!customTag.trim()) return;
    if (!tags.includes(customTag.trim())) {
      onChange([...tags, customTag.trim()]);
    }
    setCustomTag('');
  };

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
          <Tag className="w-3.5 h-3.5 text-emerald-400" />
          Confirm & edit tags
        </span>
        <span className="text-[10px] font-medium text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
          AI suggested · confirm with donor
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {COMMON_TAGS.map((tag) => {
          const isSelected = tags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                isSelected
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                  : 'bg-canvas/70 text-slate-400 border border-hairline hover:border-slate-600 hover:text-slate-200'
              }`}
            >
              {isSelected && <Check className="w-3 h-3" />}
              {tag}
            </button>
          );
        })}
        {tags
          .filter((t) => !COMMON_TAGS.includes(t))
          .map((custom) => (
            <span
              key={custom}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40"
            >
              <Check className="w-3 h-3" />
              <span>{custom}</span>
              <button
                type="button"
                onClick={() => onChange(tags.filter((t) => t !== custom))}
                aria-label={`Remove ${custom}`}
                className="ml-0.5 text-emerald-400 hover:text-ink cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
      </div>

      <form onSubmit={addCustomTag} className="flex gap-2 pt-1">
        <input
          type="text"
          placeholder="Add a custom tag..."
          value={customTag}
          onChange={(e) => setCustomTag(e.target.value)}
          className="flex-1 bg-canvas/80 border border-hairline rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-400/70 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-surface-2 hover:bg-[#1d2c3e] border border-hairline text-slate-200 px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add
        </button>
      </form>
    </div>
  );
}
