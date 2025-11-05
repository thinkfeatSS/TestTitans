import { Metadata } from 'next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ContactPageContent from '../components/pages/ContactPageContent';

export const metadata: Metadata = {
  title: 'Contact Us | TestTitans - Get in Touch',
  description: 'Contact TestTitans for support, inquiries, or feedback. We\'re here to help you with your mock test preparation journey.',
  keywords: 'contact testtitans, support, help, inquiry, feedback',
  openGraph: {
    title: 'Contact Us | TestTitans',
    description: 'Get in touch with TestTitans support team.',
    type: 'website',
    url: 'https://testtitans.com/contact',
  },
  alternates: {
    canonical: 'https://testtitans.com/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <Header />
      <ContactPageContent />
      <Footer />
    </div>
  );
}

