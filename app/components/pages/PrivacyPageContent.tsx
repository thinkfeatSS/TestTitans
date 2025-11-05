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
    title: 'Information We Collect',
    content: `We collect information that you provide directly to us, including:
• Name and contact information (email address, phone number)
• Account credentials (username, password)
• Test results and performance data
• Payment information (processed securely through third-party providers)
• Communication preferences and feedback`,
  },
  {
    title: 'How We Use Your Information',
    content: `We use the information we collect to:
• Provide, maintain, and improve our services
• Process your test registrations and deliver results
• Send you important updates and notifications
• Analyze usage patterns to improve our platform
• Respond to your inquiries and provide customer support
• Detect and prevent fraud or abuse`,
  },
  {
    title: 'Information Sharing',
    content: `We do not sell your personal information. We may share your information only in the following circumstances:
• With your explicit consent
• To comply with legal obligations
• To protect our rights and safety
• With service providers who assist in our operations (under strict confidentiality agreements)
• In connection with a business transfer or merger`,
  },
  {
    title: 'Data Security',
    content: `We implement appropriate technical and organizational measures to protect your personal information:
• Encryption of data in transit and at rest
• Regular security assessments and updates
• Limited access to personal data on a need-to-know basis
• Secure authentication and authorization processes`,
  },
  {
    title: 'Your Rights',
    content: `You have the right to:
• Access your personal information
• Correct inaccurate data
• Request deletion of your data
• Object to processing of your data
• Data portability
• Withdraw consent at any time`,
  },
  {
    title: 'Cookies and Tracking',
    content: `We use cookies and similar technologies to:
• Remember your preferences
• Analyze site traffic and usage
• Provide personalized content
You can control cookies through your browser settings.`,
  },
  {
    title: 'Children\'s Privacy',
    content: `Our services are intended for users aged 13 and above. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child, please contact us immediately.`,
  },
  {
    title: 'Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date. We encourage you to review this policy periodically.`,
  },
];

export default function PrivacyPageContent() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="bg-white border-b">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900">Privacy Policy</span>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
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
                At TestTitans, we are committed to protecting your privacy. This Privacy Policy explains how we collect, 
                use, disclose, and safeguard your information when you use our online mock test platform. Please read 
                this policy carefully to understand our practices regarding your personal data.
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
                  <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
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
                If you have any questions about this Privacy Policy or our data practices, please contact us at:
              </p>
              <div className="mt-4 space-y-2 text-gray-600">
                <p><strong>Email:</strong> privacy@testtitans.com</p>
                <p><strong>Address:</strong> Office #123, ABC Building, Karachi, Pakistan</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

