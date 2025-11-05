import { Metadata } from 'next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import AboutPageContent from '../components/pages/AboutPageContent';

export const metadata: Metadata = {
  title: 'About Us | TestTitans - Pakistan\'s Leading Mock Test Platform',
  description: 'Learn about TestTitans, Pakistan\'s premier online mock test platform for MDCAT, ECAT, IBA, and government job preparation. Empowering students with quality practice tests.',
  keywords: 'about testtitans, mock test platform Pakistan, MDCAT preparation, ECAT practice, entry test preparation',
  openGraph: {
    title: 'About Us | TestTitans',
    description: 'Pakistan\'s premier online mock test platform for entry tests and job preparation.',
    type: 'website',
    url: 'https://testtitans.com/about',
  },
  alternates: {
    canonical: 'https://testtitans.com/about',
  },
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <Header />
      <AboutPageContent />
      <Footer />
    </div>
  );
}

