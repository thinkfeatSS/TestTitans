import { Metadata } from 'next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import AllTestsPageContent from '../components/pages/AllTestsPageContent';

export const metadata: Metadata = {
  title: 'All Tests | TestTitans - MDCAT, ECAT, IBA Mock Tests',
  description: 'Browse our complete catalog of mock tests for MDCAT, ECAT, IBA, government jobs, and university entry tests in Pakistan. 500+ practice tests available.',
  keywords: 'mdcat mock tests, ecat practice tests, IBA test preparation, government job tests, entry test practice Pakistan',
  openGraph: {
    title: 'All Tests | TestTitans',
    description: 'Browse 500+ mock tests for MDCAT, ECAT, IBA, and other entry tests.',
    type: 'website',
    url: 'https://testtitans.com/tests',
  },
  alternates: {
    canonical: 'https://testtitans.com/tests',
  },
};

export default function AllTestsPage() {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <Header />
      <AllTestsPageContent />
      <Footer />
    </div>
  );
}

