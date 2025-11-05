import { Metadata } from 'next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HowItWorksPageContent from '../components/pages/HowItWorksPageContent';

export const metadata: Metadata = {
  title: 'How It Works | TestTitans - Mock Test Platform Guide',
  description: 'Learn how TestTitans works. Simple steps to access mock tests, take exams, get instant results, and track your progress for MDCAT, ECAT, and other entry tests.',
  keywords: 'how testtitans works, mock test process, online exam platform, test preparation guide',
  openGraph: {
    title: 'How It Works | TestTitans',
    description: 'Simple steps to access and take mock tests on TestTitans platform.',
    type: 'website',
    url: 'https://testtitans.com/how-it-works',
  },
  alternates: {
    canonical: 'https://testtitans.com/how-it-works',
  },
};

export default function HowItWorksPage() {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <Header />
      <HowItWorksPageContent />
      <Footer />
    </div>
  );
}

