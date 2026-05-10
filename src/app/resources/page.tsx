import type { Metadata } from 'next';
import ResourceList from '@/components/resources/ResourceList';

export const metadata: Metadata = {
  title: 'Mental Health Resources – MindfulCare',
  description: 'Evidence-based articles and guides on anxiety, depression, stress, relationships, mindfulness, and more.',
};

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Page header */}
      <div className="bg-teal-950 px-4 py-14 text-center sm:px-6 lg:px-8">
        <h1 className="mb-3 font-heading text-3xl font-bold text-white sm:text-4xl">
          Mental Health Resources
        </h1>
        <p className="mx-auto max-w-xl text-teal-300">
          Evidence-based articles and practical guides, written by licensed clinicians.
        </p>
      </div>

      {/* Content */}
      <div className="container-max section-padding">
        <ResourceList />
      </div>
    </div>
  );
}
