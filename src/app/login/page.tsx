import { Metadata } from 'next';
import { LoginForm } from '@/components/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Sign In | Finova',
  description:
    'Sign in to your Finova workspace demo. Access real-time revenue tracking, expense audits, cash flow runway metrics, and executive reporting.',
  openGraph: {
    title: 'Sign In — Finova Financial Workspace',
    description: 'Secure demo authentication portal for Finova financial clarity workspace.',
  },
};

export default function LoginPage() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <LoginForm />
    </main>
  );
}
