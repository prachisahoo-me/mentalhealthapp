import Image from 'next/image';
import { Provider } from '@/types';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Star, Video, Phone, MapPin } from 'lucide-react';

const sessionIcons = {
  video: { icon: Video, label: 'Video' },
  phone: { icon: Phone, label: 'Phone' },
  'in-person': { icon: MapPin, label: 'In-Person' },
};

interface ProviderCardProps {
  provider: Provider;
}

export default function ProviderCard({ provider }: ProviderCardProps) {
  return (
    <div className="flex flex-col rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Card header */}
      <div className="flex items-start gap-4 border-b border-slate-100 p-6">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
          <Image
            src={provider.imageUrl}
            alt={provider.name}
            fill
            className="object-cover"
            sizes="64px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-slate-900 truncate">{provider.name}</h3>
              <p className="text-sm text-slate-500">{provider.title}</p>
            </div>
            {provider.acceptingNew ? (
              <span className="shrink-0 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
                Accepting New
              </span>
            ) : (
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-500">
                Waitlist
              </span>
            )}
          </div>
          <div className="mt-1.5 flex items-center gap-1">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-slate-800">{provider.rating}</span>
            <span className="text-sm text-slate-400">({provider.reviewCount} reviews)</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 p-6">
        <p className="mb-4 text-sm leading-relaxed text-slate-500 line-clamp-3">{provider.bio}</p>

        {/* Specialties */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {provider.specialties.map((s) => (
            <Badge key={s} label={s} color="teal" />
          ))}
        </div>

        {/* Session types */}
        <div className="mb-3 flex flex-wrap gap-3">
          {provider.sessionTypes.map((type) => {
            const { icon: Icon, label } = sessionIcons[type];
            return (
              <span key={type} className="flex items-center gap-1 text-xs text-slate-500">
                <Icon className="h-3.5 w-3.5 text-teal-600" />
                {label}
              </span>
            );
          })}
        </div>

        {/* Languages & availability */}
        <div className="mb-1 text-xs text-slate-400">
          <span className="font-medium text-slate-600">Languages:</span> {provider.languages.join(', ')}
        </div>
        <div className="text-xs text-slate-400">
          <span className="font-medium text-slate-600">Available:</span> {provider.availability}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-100 p-6">
        <Button href="/providers" size="sm" className="w-full" disabled={!provider.acceptingNew}>
          {provider.acceptingNew ? 'Book a Session' : 'Join Waitlist'}
        </Button>
      </div>
    </div>
  );
}
