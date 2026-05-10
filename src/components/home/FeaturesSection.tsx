import { VideoIcon, CalendarCheck, BookOpen, Lock } from 'lucide-react';

const features = [
  {
    icon: VideoIcon,
    title: 'Video, Phone & In-Person',
    description:
      'Choose the format that works best for you. All session types are available through our vetted network of providers.',
  },
  {
    icon: CalendarCheck,
    title: 'Easy Scheduling',
    description:
      'Browse provider availability and book an appointment in minutes — no waiting rooms, no phone tag.',
  },
  {
    icon: BookOpen,
    title: 'Evidence-Based Resources',
    description:
      'Access our library of articles, guides, and self-assessment tools written by clinical professionals.',
  },
  {
    icon: Lock,
    title: 'Private & Confidential',
    description:
      'Your privacy is paramount. All sessions and personal data are protected under HIPAA-compliant standards.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-white section-padding">
      <div className="container-max">
        <div className="mb-14 text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
            How MindfulCare Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-500">
            We&apos;ve removed every barrier between you and quality mental health support.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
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
  );
}
