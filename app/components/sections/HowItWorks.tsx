'use client';

import { motion } from 'framer-motion';
import { UserPlus, FileText, Clock, BarChart3, Award } from 'lucide-react';
import Link from 'next/link';

const steps = [
  {
    icon: UserPlus,
    title: 'Sign Up Free',
    description: 'Create your account in seconds. No credit card required.',
    step: '01'
  },
  {
    icon: FileText,
    title: 'Choose Your Test',
    description: 'Browse our test categories and select the exam you want to practice.',
    step: '02'
  },
  {
    icon: Clock,
    title: 'Take the Test',
    description: 'Complete the mock exam under real exam conditions with timing.',
    step: '03'
  },
  {
    icon: BarChart3,
    title: 'Get Results',
    description: 'Receive instant results with detailed performance analysis and insights.',
    step: '04'
  },
  {
    icon: Award,
    title: 'Improve & Repeat',
    description: 'Identify weak areas, practice more, and track your improvement over time.',
    step: '05'
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 bg-white md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Getting started is easy. Follow these simple steps to begin your test preparation journey.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line (hidden on mobile) */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200" />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 mb-4 relative z-10">
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-xs font-bold text-primary-700 z-20">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <button className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all shadow-md hover:shadow-lg">
            Get Started Now
          </button>
        </motion.div>
              <div className="pt-4">
              <Link href={`/how-it-works`} className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                Learn More →
              </Link>
            </div>
      </div>
      
    </section>
  );
}

