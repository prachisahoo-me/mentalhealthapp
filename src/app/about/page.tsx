import type { Metadata } from 'next';
import { Heart, ShieldCheck, Users, Award } from 'lucide-react';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'About Us – MindfulCare',
  description: 'Learn about MindfulCare\'s mission to make quality mental health care accessible to everyone.',
};

const values = [
  {
    icon: Heart,
    title: 'Compassion First',
    description:
      'Every decision we make is rooted in genuine care for the people we serve. Mental health is not a transaction — it\'s a relationship.',
  },
  {
    icon: ShieldCheck,
    title: 'Rigorous Standards',
    description:
      'All providers are independently licensed, carry full malpractice coverage, and are continuously reviewed for quality.',
  },
  {
    icon: Users,
    title: 'Inclusive Care',
    description:
      'We celebrate diversity and actively recruit providers who reflect the communities they serve — across culture, identity, and language.',
  },
  {
    icon: Award,
    title: 'Evidence-Based',
    description:
      'Our resources and provider directory are guided by clinical research and reviewed by our in-house clinical advisory board.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-teal-950 px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="mb-4 font-heading text-4xl font-bold text-white sm:text-5xl">Our Mission</h1>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-teal-200">
          MindfulCare exists to remove every barrier between a person in pain and the professional support they deserve.
        </p>
      </div>

      {/* Story */}
      <section className="container-max section-padding">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-4 font-heading text-2xl font-bold text-slate-900">Why We Exist</h2>
              <p className="text-slate-500 leading-relaxed">
                Too many people spend weeks or months trying to find a therapist — navigating insurance, waiting lists,
                and stigma — and give up before they ever get help. MindfulCare was built to change that.
              </p>
            </div>
            <div>
              <h2 className="mb-4 font-heading text-2xl font-bold text-slate-900">How We Help</h2>
              <p className="text-slate-500 leading-relaxed">
                We connect individuals with licensed, compassionate providers and complement that care with
                evidence-based educational resources — so that healing can begin at any stage of the journey.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="mb-16 grid grid-cols-2 gap-6 rounded-2xl bg-teal-50 p-8 sm:grid-cols-4">
            {[
              { value: '50+', label: 'Licensed Providers' },
              { value: '500+', label: 'Clients Helped' },
              { value: '48hr', label: 'Avg. Time to First Session' },
              { value: '4.8★', label: 'Average Provider Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-heading text-3xl font-bold text-teal-700">{value}</p>
                <p className="mt-1 text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 section-padding">
        <div className="container-max">
          <h2 className="mb-12 text-center font-heading text-3xl font-bold text-slate-900">Our Values</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="mb-4 inline-flex rounded-xl bg-teal-50 p-3">
                  <Icon className="h-6 w-6 text-teal-700" />
                </div>
                <h3 className="mb-2 font-semibold text-slate-900">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-max section-padding text-center">
        <h2 className="mb-4 font-heading text-3xl font-bold text-slate-900">Join Us on the Journey</h2>
        <p className="mx-auto mb-8 max-w-xl text-slate-500">
          Whether you are seeking support or want to provide it, MindfulCare is your home.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/providers" size="lg">Find a Provider</Button>
          <Button href="/resources" size="lg" variant="outline">Explore Resources</Button>
        </div>
      </section>
    </div>
  );
}
