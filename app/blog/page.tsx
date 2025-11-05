import { Metadata } from 'next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import BlogPageContent from '../components/pages/BlogPageContent';

export const metadata: Metadata = {
  title: 'Blog | TestTitans - Test Preparation Tips & Articles',
  description: 'Read expert articles, tips, and guides for MDCAT, ECAT, and entry test preparation. Stay updated with the latest test strategies and study techniques.',
  keywords: 'test preparation tips, mdcat study guide, ecat preparation, entry test strategies, study techniques',
  openGraph: {
    title: 'Blog | TestTitans',
    description: 'Expert tips and guides for test preparation in Pakistan.',
    type: 'website',
    url: 'https://testtitans.com/blog',
  },
  alternates: {
    canonical: 'https://testtitans.com/blog',
  },
};

export default function BlogPage() {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <Header />
      <BlogPageContent />
      <Footer />
    </div>
  );
}

