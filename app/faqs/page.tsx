import { Metadata } from 'next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import FAQsPageContent from '../components/pages/FAQsPageContent';

export const metadata: Metadata = {
  title: 'FAQs | TestTitans - Frequently Asked Questions',
  description: 'Find answers to common questions about TestTitans mock test platform, MDCAT, ECAT preparation, and more.',
  keywords: 'testtitans faq, frequently asked questions, mock test help, test preparation questions',
  openGraph: {
    title: 'FAQs | TestTitans',
    description: 'Frequently asked questions about TestTitans platform.',
    type: 'website',
    url: 'https://testtitans.com/faqs',
  },
  alternates: {
    canonical: 'https://testtitans.com/faqs',
  },
};

export default function FAQsPage() {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <Header />
      <FAQsPageContent />
      <Footer />
    </div>
  );
}

