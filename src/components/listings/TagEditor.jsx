import React, { useState } from 'react';
import { COMMON_TAGS } from '../../utils/constants';
import { Tag, Plus, X } from 'lucide-react';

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
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-slate-300 flex items-center space-x-1.5">
          <Tag className="w-3.5 h-3.5 text-emerald-400" />
          <span>AI Suggested Tags (Confirm & Edit)</span>
        </label>
        <span className="text-[10px] text-amber-400/90 font-medium">AI suggested, confirm with donor</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {COMMON_TAGS.map((tag) => {
          const isSelected = tags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {tag} {isSelected && '✓'}
            </button>
          );
        })}
        {tags
          .filter((t) => !COMMON_TAGS.includes(t))
          .map((custom) => (
            <span
              key={custom}
              className="inline-flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
            >
              <span>{custom}</span>
              <button type="button" onClick={() => onChange(tags.filter((t) => t !== custom))}>
                <X className="w-3 h-3 text-emerald-400 hover:text-white" />
              </button>
            </span>
          ))}
      </div>

      <form onSubmit={addCustomTag} className="flex space-x-2 pt-1">
        <input
          type="text"
          placeholder="Add custom tag..."
          value={customTag}
          onChange={(e) => setCustomTag(e.target.value)}
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-xl text-xs font-medium flex items-center space-x-1 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </form>
    </div>
  );
}
