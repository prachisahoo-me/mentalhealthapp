'use client';

import { useState, useMemo } from 'react';
import { providers as allProviders } from '@/data/providers';
import ProviderCard from './ProviderCard';
import ProviderFilter, { FilterState } from './ProviderFilter';

export default function ProviderList() {
  const [filters, setFilters] = useState<FilterState>({
    query: '',
    specialty: 'All Specialties',
    sessionType: 'All Types',
    acceptingNew: false,
  });

  const filtered = useMemo(() => {
    return allProviders.filter((p) => {
      if (filters.query) {
        const q = filters.query.toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.specialties.some((s) => s.toLowerCase().includes(q));
        if (!match) return false;
      }
      if (filters.specialty !== 'All Specialties') {
        if (!p.specialties.includes(filters.specialty)) return false;
      }
      if (filters.sessionType !== 'All Types') {
        if (!p.sessionTypes.includes(filters.sessionType as 'video' | 'phone' | 'in-person')) return false;
      }
      if (filters.acceptingNew && !p.acceptingNew) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="space-y-8">
      <ProviderFilter onChange={setFilters} />

      <p className="text-sm text-slate-500">
        Showing <span className="font-semibold text-teal-700">{filtered.length}</span> provider
        {filtered.length !== 1 ? 's' : ''}
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 py-16 text-center">
          <p className="text-slate-500">No providers match your filters. Try adjusting your search.</p>
        </div>
      )}
    </div>
  );
}
