'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

export interface FilterState {
  query: string;
  specialty: string;
  sessionType: string;
  acceptingNew: boolean;
}

interface ProviderFilterProps {
  onChange: (filters: FilterState) => void;
}

const specialties = [
  'All Specialties',
  'Anxiety',
  'Depression',
  'Trauma',
  'Relationships',
  'Grief',
  'Addiction',
  'Couples',
  'ADHD',
  'LGBTQ+',
];

const sessionTypes = ['All Types', 'video', 'phone', 'in-person'];

export default function ProviderFilter({ onChange }: ProviderFilterProps) {
  const [filters, setFilters] = useState<FilterState>({
    query: '',
    specialty: 'All Specialties',
    sessionType: 'All Types',
    acceptingNew: false,
  });

  const update = (partial: Partial<FilterState>) => {
    const next = { ...filters, ...partial };
    setFilters(next);
    onChange(next);
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name or specialty…"
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        {/* Specialty */}
        <select
          value={filters.specialty}
          onChange={(e) => update({ specialty: e.target.value })}
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-400"
        >
          {specialties.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        {/* Session type */}
        <select
          value={filters.sessionType}
          onChange={(e) => update({ sessionType: e.target.value })}
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-400"
        >
          {sessionTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>

        {/* Accepting new */}
        <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={filters.acceptingNew}
            onChange={(e) => update({ acceptingNew: e.target.checked })}
            className="rounded border-slate-300 text-teal-600 focus:ring-teal-400"
          />
          <SlidersHorizontal className="h-4 w-4 text-teal-600" />
          Accepting New
        </label>
      </div>
    </div>
  );
}
