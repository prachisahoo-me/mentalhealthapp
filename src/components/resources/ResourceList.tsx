'use client';

import { useState, useMemo } from 'react';
import { resources as allResources } from '@/data/resources';
import ResourceCard from './ResourceCard';
import { ResourceCategory } from '@/types';

const categories: { label: string; value: ResourceCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Anxiety', value: 'anxiety' },
  { label: 'Depression', value: 'depression' },
  { label: 'Stress', value: 'stress' },
  { label: 'Relationships', value: 'relationships' },
  { label: 'Grief', value: 'grief' },
  { label: 'Self-Care', value: 'self-care' },
  { label: 'Mindfulness', value: 'mindfulness' },
];

export default function ResourceList() {
  const [active, setActive] = useState<ResourceCategory | 'all'>('all');

  const filtered = useMemo(
    () => (active === 'all' ? allResources : allResources.filter((r) => r.category === active)),
    [active],
  );

  return (
    <div className="space-y-8">
      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActive(cat.value)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              active === cat.value
                ? 'bg-teal-700 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>
    </div>
  );
}
