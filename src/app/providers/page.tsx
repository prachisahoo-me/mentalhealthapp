import type { Metadata } from 'next';
import ProviderList from '@/components/providers/ProviderList';

export const metadata: Metadata = {
  title: 'Find a Provider – MindfulCare',
  description: 'Browse licensed therapists, counselors, and psychiatrists. Filter by specialty, session type, and availability.',
};

export default function ProvidersPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page header */}
      <div className="bg-teal-950 px-4 py-14 text-center sm:px-6 lg:px-8">
        <h1 className="mb-3 font-heading text-3xl font-bold text-white sm:text-4xl">
          Find Your Therapist
        </h1>
        <p className="mx-auto max-w-xl text-teal-300">
          Every provider in our network is licensed, vetted, and committed to compassionate care.
        </p>
      </div>

      {/* Content */}
      <div className="container-max section-padding">
        <ProviderList />
      </div>
    </div>
  );
}
