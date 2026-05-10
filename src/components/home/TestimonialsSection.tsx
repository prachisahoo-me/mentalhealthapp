import { Testimonial } from '@/types';
import { Quote } from 'lucide-react';

const testimonials: Testimonial[] = [
  {
    id: '1',
    quote:
      'Finding a therapist used to feel impossible. MindfulCare matched me with Dr. Chen within two days — and she has genuinely changed my life.',
    author: 'Jordan M.',
    role: 'Client since 2025',
  },
  {
    id: '2',
    quote:
      'As someone who was skeptical of online therapy, I was blown away by how connected and supported I felt from the very first session.',
    author: 'Priya K.',
    role: 'Client since 2025',
  },
  {
    id: '3',
    quote:
      'The resources on this site helped me understand what I was experiencing before I even booked my first appointment. That framing was invaluable.',
    author: 'Devon R.',
    role: 'Client since 2024',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-teal-950 section-padding">
      <div className="container-max">
        <div className="mb-14 text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold text-white sm:text-4xl">
            Stories of Healing
          </h2>
          <p className="mx-auto max-w-2xl text-teal-300">
            Real experiences from people who took the first step.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.id} className="rounded-2xl bg-teal-900/60 p-8">
              <Quote className="mb-4 h-8 w-8 text-teal-400 opacity-60" />
              <p className="mb-6 text-base leading-relaxed text-teal-100">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <p className="font-semibold text-white">{t.author}</p>
                <p className="text-sm text-teal-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
