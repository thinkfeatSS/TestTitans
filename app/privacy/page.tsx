import { Metadata } from 'next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import PrivacyPageContent from '../components/pages/PrivacyPageContent';

export const metadata: Metadata = {
  title: 'Privacy Policy | TestTitans',
  description: 'Read TestTitans privacy policy to understand how we collect, use, and protect your personal information.',
  keywords: 'privacy policy, data protection, user privacy',
  openGraph: {
    title: 'Privacy Policy | TestTitans',
    description: 'TestTitans privacy policy and data protection practices.',
    type: 'website',
    url: 'https://testtitans.com/privacy',
  },
  alternates: {
    canonical: 'https://testtitans.com/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <Header />
      <PrivacyPageContent />
      <Footer />
    </div>
  );
}

