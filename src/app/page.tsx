import HeroSection from '@/components/home/HeroSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CTASection from '@/components/home/CTASection';
import { providers } from '@/data/providers';
import { resources } from '@/data/resources';
import ProviderCard from '@/components/providers/ProviderCard';
import ResourceCard from '@/components/resources/ResourceCard';
import Button from '@/components/ui/Button';

export default function HomePage() {
  const featuredProviders = providers.filter((p) => p.acceptingNew).slice(0, 3);
  const featuredResources = resources.slice(0, 3);

  return (
    <>
      <HeroSection />
      <FeaturesSection />

      {/* Featured Providers */}
      <section className="bg-slate-50 section-padding">
        <div className="container-max">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold text-slate-900">Featured Providers</h2>
              <p className="mt-1 text-slate-500">Accepting new clients this week.</p>
            </div>
            <Button href="/providers" variant="outline" size="sm">
              View All Providers
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProviders.map((p) => (
              <ProviderCard key={p.id} provider={p} />
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Featured Resources */}
      <section className="bg-white section-padding">
        <div className="container-max">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold text-slate-900">Latest Resources</h2>
              <p className="mt-1 text-slate-500">Evidence-based articles written by clinicians.</p>
            </div>
            <Button href="/resources" variant="outline" size="sm">
              View All Resources
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredResources.map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
