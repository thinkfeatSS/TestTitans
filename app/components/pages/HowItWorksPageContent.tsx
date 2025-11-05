'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { UserPlus, Search, Play, BarChart3, Target } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const steps = [
  {
    icon: UserPlus,
    title: 'Create Your Account',
    description: 'Sign up for free in less than a minute. Just provide your email and create a password. No credit card required.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Search,
    title: 'Choose Your Test',
    description: 'Browse our extensive catalog of mock tests. Filter by category (MDCAT, ECAT, IBA, Government Jobs) or search for specific tests.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Play,
    title: 'Take the Mock Test',
    description: 'Start your practice test anytime, anywhere. Our timer keeps track of your pace, just like the real exam.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: BarChart3,
    title: 'Get Instant Results',
    description: 'Submit your test and receive immediate results with detailed score breakdown, subject-wise performance, and time analysis.',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Target,
    title: 'Track Your Progress',
    description: 'Monitor your improvement over time with comprehensive analytics, progress charts, and personalized recommendations.',
    color: 'from-indigo-500 to-purple-500',
  },
];

const features = [
  'Instant results with detailed score breakdown',
  'Subject-wise performance analysis',
  'Time management insights',
  'Comparison with previous attempts',
  'Personalized improvement recommendations',
  'Access to detailed explanations',
  'Unlimited practice attempts',
  'Mobile-friendly test interface',
];

export default function HowItWorksPageContent() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="bg-white border-b">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900">How It Works</span>
          </nav>
        </div>
      </section>

      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-purple-700 py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto">
              Getting started with TestTitans is simple. Follow these easy steps to begin your preparation journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col md:flex-row items-center gap-8"
              >
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0`}>
                  <step.icon className="h-10 w-10 text-white" />
                </div>
                <Card className="flex-1">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-lg text-gray-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What You Get</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive features to enhance your test preparation experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full text-center">
                  <div className="text-gray-900 font-medium">{feature}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-12 text-center text-white"
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Join thousands of students preparing for their entry tests. Start practicing today!
            </p>
            <Button variant="outline" className="bg-white text-primary-600 hover:bg-gray-100">
              Get Started Free
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

