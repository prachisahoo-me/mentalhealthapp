import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'MindfulCare – Mental Health Counseling',
  description:
    'Professional mental health counseling services. Find licensed therapists, schedule sessions, and access evidence-based resources for your wellbeing.',
  keywords: ['mental health', 'counseling', 'therapy', 'therapist', 'anxiety', 'depression'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
