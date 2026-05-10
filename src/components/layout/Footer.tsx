import Link from 'next/link';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';

const links = {
  Services: [
    { label: 'Individual Therapy', href: '/providers' },
    { label: 'Couples Counseling', href: '/providers' },
    { label: 'Group Sessions', href: '/providers' },
    { label: 'Psychiatric Care', href: '/providers' },
  ],
  Resources: [
    { label: 'Mental Health Blog', href: '/resources' },
    { label: 'Crisis Hotlines', href: '/resources' },
    { label: 'Self-Assessment', href: '/resources' },
    { label: 'FAQ', href: '/about' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Team', href: '/about' },
    { label: 'Privacy Policy', href: '/about' },
    { label: 'Terms of Service', href: '/about' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-teal-950 text-teal-100">
      {/* Crisis banner */}
      <div className="bg-teal-800 px-4 py-3 text-center text-sm sm:px-6">
        <span className="font-semibold text-white">If you are in crisis, please call or text </span>
        <a href="tel:988" className="font-bold text-teal-200 underline hover:text-white">
          988
        </a>
        <span className="text-white"> (Suicide & Crisis Lifeline) — available 24 / 7.</span>
      </div>

      <div className="container-max px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold text-white">
              <Heart className="h-5 w-5 fill-teal-400 text-teal-400" />
              MindfulCare
            </Link>
            <p className="mb-6 text-sm leading-relaxed text-teal-300">
              Connecting people with compassionate, licensed mental health professionals. Your wellbeing is our purpose.
            </p>
            <ul className="space-y-2 text-sm text-teal-300">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-teal-400" />
                (800) 555-CARE
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-teal-400" />
                hello@mindfulcare.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-teal-400" />
                Serving the United States
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{category}</h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-teal-300 transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-teal-800 pt-6 text-center text-xs text-teal-500">
          © {new Date().getFullYear()} MindfulCare. All rights reserved. — This site is for informational purposes only
          and does not constitute medical advice.
        </div>
      </div>
    </footer>
  );
}
