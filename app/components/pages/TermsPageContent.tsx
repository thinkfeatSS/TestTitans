'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Card from '../common/Card';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const sections = [
  {
    title: 'Acceptance of Terms',
    content: `By accessing and using TestTitans, you accept and agree to be bound by these Terms and Conditions. 
    If you do not agree to these terms, you must not use our services.`,
  },
  {
    title: 'Use of Service',
    content: `You agree to use TestTitans only for lawful purposes and in accordance with these Terms. You agree:
• Not to attempt to gain unauthorized access to any part of the platform
• Not to interfere with or disrupt the service or servers
• Not to use automated systems to access the service without permission
• To provide accurate and truthful information when creating an account
• To maintain the security of your account credentials`,
  },
  {
    title: 'Account Registration',
    content: `To access certain features, you must register for an account. You agree to:
• Provide accurate, current, and complete information
• Maintain and update your information as necessary
• Maintain the security of your password
• Accept responsibility for all activities under your account
• Notify us immediately of any unauthorized use`,
  },
  {
    title: 'Test Content and Intellectual Property',
    content: `All content on TestTitans, including test questions, explanations, and materials, is protected by 
    copyright and intellectual property laws. You may not:
• Copy, reproduce, or distribute test content
• Use content for commercial purposes without permission
• Create derivative works from our content
• Share your account or test access with others`,
  },
  {
    title: 'Payment and Refunds',
    content: `• Payments are processed securely through third-party payment providers
• Subscription fees are billed in advance according to your chosen plan
• Refunds are available within 7 days of purchase, subject to our refund policy
• We reserve the right to change pricing with 30 days' notice
• Unused credits or subscription time cannot be transferred`,
  },
  {
    title: 'User Conduct',
    content: `You agree not to:
• Use the service for any illegal or unauthorized purpose
• Violate any applicable laws or regulations
• Transmit any viruses, malware, or harmful code
• Engage in any activity that could damage or impair the service
• Impersonate any person or entity
• Collect user information without consent`,
  },
  {
    title: 'Limitation of Liability',
    content: `TestTitans provides test preparation materials "as is" without warranties. We do not guarantee:
• That test results will improve actual exam scores
• The accuracy of all test questions and answers
• Uninterrupted or error-free service
Our liability is limited to the amount you paid for the service in the 12 months prior to the claim.`,
  },
  {
    title: 'Termination',
    content: `We reserve the right to suspend or terminate your account if you:
• Violate these Terms and Conditions
• Engage in fraudulent or illegal activity
• Abuse the service or other users
• Fail to pay required fees
You may cancel your account at any time through your account settings.`,
  },
  {
    title: 'Changes to Terms',
    content: `We may modify these Terms at any time. We will notify users of material changes via email or 
    through the platform. Continued use of the service after changes constitutes acceptance of the new terms.`,
  },
];

export default function TermsPageContent() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="bg-white border-b">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900">Terms & Conditions</span>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto">
              Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-4xl mx-auto mb-12"
          >
            <Card>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Welcome to TestTitans. These Terms and Conditions govern your use of our online mock test platform. 
                Please read these terms carefully before using our services. By using TestTitans, you agree to be 
                bound by these terms.
              </p>
            </Card>
          </motion.div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {section.content}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto mt-12"
          >
            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                If you have any questions about these Terms and Conditions, please contact us at:
              </p>
              <div className="mt-4 space-y-2 text-gray-600">
                <p><strong>Email:</strong> legal@testtitans.com</p>
                <p><strong>Address:</strong> Office #123, ABC Building, Karachi, Pakistan</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

