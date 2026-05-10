import Image from 'next/image';
import Link from 'next/link';
import { Resource } from '@/types';
import Badge from '@/components/ui/Badge';
import { Clock } from 'lucide-react';

interface ResourceCardProps {
  resource: Resource;
}

const categoryColor: Record<string, 'teal' | 'blue' | 'purple' | 'amber' | 'slate'> = {
  anxiety: 'blue',
  depression: 'purple',
  stress: 'amber',
  relationships: 'teal',
  grief: 'slate',
  'self-care': 'teal',
  mindfulness: 'teal',
};

export default function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Link
      href={`/resources/${resource.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      {/* Image */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <Image
          src={resource.imageUrl}
          alt={resource.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between">
          <Badge label={resource.category} color={categoryColor[resource.category] ?? 'teal'} />
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            {resource.readTime} min read
          </span>
        </div>
        <h3 className="mb-2 font-semibold leading-snug text-slate-900 group-hover:text-teal-700 transition-colors">
          {resource.title}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-slate-500 line-clamp-3">{resource.summary}</p>
        <p className="mt-4 text-xs text-slate-400">
          {new Date(resource.publishedAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>
    </Link>
  );
}
