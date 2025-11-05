import { Metadata } from 'next';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import TestCategories from './components/sections/TestCategories';
import HowItWorks from './components/sections/HowItWorks';
import PhysicalMockTests from './components/sections/PhysicalMockTests';
import Features from './components/sections/Features';
import Partners from './components/sections/Partners';
import Testimonials from './components/sections/Testimonials';
import Pricing from './components/sections/Pricing';
import BlogPreview from './components/sections/BlogPreview';
import ContactForm from './components/sections/ContactForm';

export const metadata: Metadata = {
  title: 'TestTitans | MDCAT, ECAT & University Entry Test Mock Exams in Pakistan',
  description: 'Prepare for MDCAT, ECAT, IBA, and government job tests with free online mock exams, instant results, and detailed performance analysis. Practice smarter with TestTitans.',
  keywords: 'mdcat mock tests, ecat online practice, entry test preparation Pakistan, IBA test, NTS test practice',
};

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      <Header />
      
      <main className="relative">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-linear-to-br from-primary-600 via-primary-700 to-purple-700">
          <Hero />
        </section>

        {/* About Section */}
        <section>
          <About />
        </section>

        {/* Test Categories Section */}
        <section>
          <TestCategories />
        </section>

        {/* How It Works Section */}
        <section>
          <HowItWorks />
        </section>

        {/* Physical Mock Tests Section */}
        <section>
          <PhysicalMockTests />
        </section>

        {/* Features Section */}
        <section>
          <Features />
        </section>

        {/* Partners Section */}
        <section>
          <Partners />
        </section>

        {/* Testimonials Section */}
        <section>
          <Testimonials />
        </section>

        {/* Pricing Section */}
        <section>
          <Pricing />
        </section>

        {/* Blog Preview Section */}
        <section>
          <BlogPreview />
        </section>

        {/* Contact Form Section */}
        <section>
          <ContactForm />
        </section>
      </main>

      <Footer />
    </div>
  );
}
