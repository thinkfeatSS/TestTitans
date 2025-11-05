'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Card from '../common/Card';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const faqCategories = [
  {
    title: 'General Questions',
    faqs: [
      {
        question: 'What is TestTitans?',
        answer: 'TestTitans is Pakistan\'s leading online mock test platform, providing comprehensive practice tests for MDCAT, ECAT, IBA, government job exams, and university entry tests. We offer instant results, detailed analytics, and expert-curated content to help students excel in their examinations.',
      },
      {
        question: 'Is TestTitans free to use?',
        answer: 'TestTitans offers both free and premium plans. You can access a limited number of tests for free. Our premium plans provide unlimited access to all tests, advanced analytics, and priority support.',
      },
      {
        question: 'Do I need to create an account?',
        answer: 'Yes, creating a free account is required to take tests and track your progress. Registration takes less than a minute and only requires your email address.',
      },
      {
        question: 'Can I use TestTitans on my mobile phone?',
        answer: 'Absolutely! TestTitans is fully responsive and works seamlessly on smartphones, tablets, and desktop computers. You can practice anytime, anywhere.',
      },
    ],
  },
  {
    title: 'Tests & Preparation',
    faqs: [
      {
        question: 'What test categories are available?',
        answer: 'We offer mock tests for MDCAT, ECAT, IBA tests, government job exams (CSS, PMS), university entry tests (LUMS, NUST, GIKI, FAST), and NTS tests. We have over 500+ tests across all categories.',
      },
      {
        question: 'Are the test questions similar to real exams?',
        answer: 'Yes, our test questions are carefully curated by subject matter experts to match the format, difficulty level, and content of real examinations. We regularly update our question bank based on recent exam patterns.',
      },
      {
        question: 'How long are the mock tests?',
        answer: 'Test duration varies by category. MDCAT and ECAT tests typically last 120 minutes, while subject-specific tests may be shorter (60 minutes). All tests clearly display the duration before you start.',
      },
      {
        question: 'Can I retake tests?',
        answer: 'Yes! With premium plans, you can take unlimited practice tests. Even on free plans, you can retake tests multiple times to improve your scores.',
      },
      {
        question: 'Do I get explanations for answers?',
        answer: 'Yes, after completing a test, you receive detailed explanations for each question, helping you understand the correct answers and learn from your mistakes.',
      },
    ],
  },
  {
    title: 'Results & Analytics',
    faqs: [
      {
        question: 'How quickly do I get my results?',
        answer: 'Results are instant! As soon as you submit your test, you\'ll receive your score, subject-wise breakdown, and detailed performance analytics immediately.',
      },
      {
        question: 'What information is included in my results?',
        answer: 'Your results include your overall score, subject-wise performance, time taken, accuracy rate, comparison with previous attempts, and detailed question-by-question analysis.',
      },
      {
        question: 'Can I download my test results?',
        answer: 'Yes, premium users can download their test results and performance reports in PDF format for offline reference.',
      },
      {
        question: 'How do I track my progress over time?',
        answer: 'Your dashboard includes comprehensive progress tracking with visual charts showing your improvement across different subjects and test categories over time.',
      },
    ],
  },
  {
    title: 'Account & Subscription',
    faqs: [
      {
        question: 'How do I upgrade to a premium plan?',
        answer: 'You can upgrade anytime from your account dashboard. Simply choose a plan that suits your needs, complete the secure payment, and you\'ll get immediate access to premium features.',
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit/debit cards, bank transfers, and mobile wallet payments through secure third-party payment gateways.',
      },
      {
        question: 'Can I cancel my subscription?',
        answer: 'Yes, you can cancel your subscription at any time from your account settings. You\'ll continue to have access until the end of your current billing period.',
      },
      {
        question: 'Do you offer refunds?',
        answer: 'We offer a 7-day money-back guarantee for new subscriptions. If you\'re not satisfied within the first week, contact our support team for a full refund.',
      },
    ],
  },
  {
    title: 'Technical Support',
    faqs: [
      {
        question: 'What if I encounter technical issues during a test?',
        answer: 'If you experience any technical problems, don\'t worry! Your progress is automatically saved. Contact our support team immediately, and we\'ll resolve the issue and ensure you can complete your test.',
      },
      {
        question: 'Which browsers are supported?',
        answer: 'TestTitans works best on modern browsers including Chrome, Firefox, Safari, and Edge. We recommend using the latest version for optimal performance.',
      },
      {
        question: 'Can I pause a test and resume later?',
        answer: 'Yes, you can pause most tests and resume them later. Your progress is saved automatically, so you can continue from where you left off.',
      },
    ],
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left p-6 hover:bg-gray-50 transition-colors rounded-xl"
        aria-expanded={isOpen}
      >
        <h3 className="text-lg font-semibold text-gray-900 pr-4">{question}</h3>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="px-6 pb-6"
        >
          <p className="text-gray-600 leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </Card>
  );
}

export default function FAQsPageContent() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="bg-white border-b">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900">FAQs</span>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto">
              Find answers to common questions about TestTitans and how to make the most of our platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="space-y-12">
            {faqCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: categoryIndex * 0.1 }}
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-8">{category.title}</h2>
                <div>
                  {category.faqs.map((faq, faqIndex) => (
                    <motion.div
                      key={faq.question}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={fadeInUp}
                      transition={{ delay: (categoryIndex * 0.1) + (faqIndex * 0.05) }}
                    >
                      <FAQItem question={faq.question} answer={faq.answer} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact CTA */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-16 text-center"
          >
            <Card className="bg-gradient-to-br from-primary-600 to-primary-700 text-white">
              <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
              <p className="text-xl text-gray-100 mb-6">
                Can't find the answer you're looking for? Our support team is here to help.
              </p>
              <Link
                href="/contact"
                className="inline-block px-8 py-3 bg-white text-primary-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Contact Support
              </Link>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

