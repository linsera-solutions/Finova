import { Metadata } from 'next';
import { PricingContent } from '@/components/pricing/PricingContent';

export const metadata: Metadata = {
  title: 'Pricing Plans & Tiers | Finova',
  description:
    'Simple, transparent pricing for modern business financial monitoring. Choose Starter, Growth, or Scale with annual discounts and zero hidden fees.',
  openGraph: {
    title: 'Finova Pricing Plans — Financial Clarity for Growing Businesses',
    description: 'Explore Starter ($19/mo), Growth ($49/mo), and Scale ($99/mo) with 14-day free trials.',
  },
};

export default function PricingPage() {
  return (
    <main>
      <PricingContent />
    </main>
  );
}
