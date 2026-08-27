export type PlanPeriod = 'monthly' | 'annual';

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaVariant: 'primary' | 'secondary' | 'outline';
}

export interface FeatureItem {
  id: string;
  title: string;
  category: 'visibility' | 'reporting' | 'collaboration' | 'insights';
  categoryLabel: string;
  description: string;
  iconName: string;
  benefits: string[];
  badge?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  metrics?: string;
  avatarInitials: string;
  avatarBg: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
  status: 'completed' | 'pending' | 'review';
  account: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'features' | 'pricing' | 'security' | 'collaboration';
}

export interface ContactFormData {
  fullName: string;
  workEmail: string;
  company: string;
  subject: string;
  message: string;
}

export interface MetricCardData {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  timeframe: string;
  subtext: string;
}

export interface ChartDataPoint {
  month: string;
  revenue: number;
  expenses: number;
  netIncome: number;
}
