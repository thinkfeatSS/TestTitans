import { Metadata } from 'next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import TermsPageContent from '../components/pages/TermsPageContent';

export const metadata: Metadata = {
  title: 'Terms & Conditions | TestTitans',
  description: 'Read TestTitans terms and conditions of service. Understand your rights and responsibilities when using our platform.',
  keywords: 'terms and conditions, terms of service, user agreement',
  openGraph: {
    title: 'Terms & Conditions | TestTitans',
    description: 'TestTitans terms and conditions of service.',
    type: 'website',
    url: 'https://testtitans.com/terms',
  },
  alternates: {
    canonical: 'https://testtitans.com/terms',
  },
};

export default function TermsPage() {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <Header />
      <TermsPageContent />
      <Footer />
    </div>
  );
}

