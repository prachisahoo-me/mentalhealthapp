import Button from '@/components/ui/Button';
import { ShieldCheck, Clock, Users } from 'lucide-react';

const trustBadges = [
  { icon: ShieldCheck, text: 'Licensed & Vetted Providers' },
  { icon: Clock, text: 'Same-Week Appointments' },
  { icon: Users, text: '500+ Clients Helped' },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-950 via-teal-800 to-teal-700">
      {/* Subtle background pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container-max section-padding relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-block rounded-full bg-teal-600/40 px-4 py-1.5 text-sm font-medium text-teal-100">
            Mental Health Care, Simplified
          </p>
          <h1 className="mb-6 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            You Deserve to Feel{' '}
            <span className="text-teal-300">Whole Again</span>
          </h1>
          <p className="mb-10 text-lg leading-relaxed text-teal-100 sm:text-xl">
            Connect with compassionate, licensed therapists and counselors. Whether you&apos;re managing anxiety,
            navigating life changes, or seeking support — we&apos;re here for you.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/providers" size="lg" variant="primary" className="bg-white text-teal-800 hover:bg-teal-50">
              Find a Therapist
            </Button>
            <Button href="/resources" size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Explore Resources
            </Button>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10">
            {trustBadges.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-teal-200">
                <Icon className="h-5 w-5 text-teal-300" />
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
