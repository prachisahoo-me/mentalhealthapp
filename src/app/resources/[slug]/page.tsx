import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { resources } from '@/data/resources';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Clock, ArrowLeft } from 'lucide-react';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resource = resources.find((r) => r.slug === params.slug);
  if (!resource) return {};
  return { title: `${resource.title} – MindfulCare`, description: resource.summary };
}

export default function ResourceDetailPage({ params }: Props) {
  const resource = resources.find((r) => r.slug === params.slug);
  if (!resource) notFound();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero image */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-200 sm:h-80">
        <Image src={resource.imageUrl} alt={resource.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-teal-950/50" />
      </div>

      <div className="container-max px-4 py-12 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link href="/resources" className="mb-6 flex items-center gap-1 text-sm text-teal-700 hover:underline">
          <ArrowLeft className="h-4 w-4" />
          Back to Resources
        </Link>

        <div className="mx-auto max-w-2xl">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge label={resource.category} color="teal" />
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Clock className="h-3.5 w-3.5" />
              {resource.readTime} min read
            </span>
            <span className="text-xs text-slate-400">
              {new Date(resource.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>

          <h1 className="mb-6 font-heading text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {resource.title}
          </h1>

          <p className="mb-8 text-lg leading-relaxed text-slate-600">{resource.summary}</p>

          <div className="prose prose-slate prose-headings:font-heading max-w-none">
            <p>
              This is a placeholder for the full article content. In production, you would store the full body of each
              article — either as MDX files, a CMS (such as Contentful or Sanity), or a database. The structure is
              already wired up to accept any content format.
            </p>
            <p>
              The slug-based routing, static path generation, and metadata are all in place. Simply replace this
              section with your content source.
            </p>
          </div>

          <div className="mt-12 rounded-2xl bg-teal-50 p-6 text-center">
            <h3 className="mb-2 font-heading text-lg font-semibold text-slate-900">
              Ready to speak with a professional?
            </h3>
            <p className="mb-4 text-sm text-slate-500">
              Our licensed therapists are available for video, phone, or in-person sessions.
            </p>
            <Button href="/providers">Find a Provider</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
