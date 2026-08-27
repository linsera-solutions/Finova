import { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Finova | Sales & Support',
  description:
    'Contact the Finova team for product questions, custom demonstrations, enterprise inquiries, or technical support. Our solutions specialists reply within 2 hours.',
  openGraph: {
    title: 'Contact Finova — Sales, Support & Enterprise Demos',
    description: 'Get in touch with the Finova team for personalized onboarding and technical support.',
  },
};

export default function ContactPage() {
  return (
    <main>
      <ContactForm />
    </main>
  );
}
