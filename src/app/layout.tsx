import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Finova — Financial Clarity for Growing Businesses',
    template: '%s | Finova B2B SaaS',
  },
  description:
    'Finova helps small and growing businesses monitor revenue, track expenses, understand cash flow, and make confident financial decisions from one centralized workspace.',
  keywords: [
    'Financial Dashboard',
    'B2B SaaS',
    'Expense Management',
    'Revenue Tracking',
    'Cash Flow Runway',
    'Financial Clarity',
    'Small Business Finance',
  ],
  authors: [{ name: 'Finova Team' }],
  openGraph: {
    title: 'Finova — Financial Clarity for Growing Businesses',
    description:
      'One centralized workspace to monitor revenue, track operating expenses, and understand business performance.',
    url: 'https://finova-demo.app',
    siteName: 'Finova',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Finova — Financial Clarity for Growing Businesses',
    description: 'Monitor financial operations, revenue streams, and expenses in one clean dashboard.',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white">
        <Navbar />
        <div className="flex-1 pt-20">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
