import Button from '@/components/ui/Button';

export default function CTASection() {
  return (
    <section className="bg-teal-50 section-padding">
      <div className="container-max">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
            Ready to Take the First Step?
          </h2>
          <p className="mb-8 text-lg text-slate-500">
            Booking your first session takes less than five minutes. A licensed therapist is waiting to help.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/providers" size="lg">
              Find a Provider
            </Button>
            <Button href="/resources" size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
