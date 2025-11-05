import { Metadata } from 'next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import PhysicalMockTestsPageContent from '../components/pages/PhysicalMockTestsPageContent';

export const metadata: Metadata = {
  title: 'Physical Mock Tests | TestTitans - Real Exam Experience',
  description: 'Register for physical mock tests at our test centers across Pakistan. Experience authentic exam conditions with instant results and detailed performance analysis.',
  keywords: 'physical mock tests Pakistan, test centers, real exam experience, MDCAT mock test centers, ECAT physical tests',
  openGraph: {
    title: 'Physical Mock Tests | TestTitans',
    description: 'Experience real exam conditions at our dedicated test centers across Pakistan.',
    type: 'website',
    url: 'https://testtitans.com/physical-mock-tests',
  },
  alternates: {
    canonical: 'https://testtitans.com/physical-mock-tests',
  },
};

export default function PhysicalMockTestsPage() {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <Header />
      <PhysicalMockTestsPageContent />
      <Footer />
    </div>
  );
}

