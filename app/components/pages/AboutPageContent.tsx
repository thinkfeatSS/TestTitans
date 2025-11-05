'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Target, Users, Award, TrendingUp } from 'lucide-react';
import Card from '../common/Card';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const stats = [
  { icon: Users, value: '100K+', label: 'Active Students' },
  { icon: Award, value: '500+', label: 'Mock Tests' },
  { icon: TrendingUp, value: '95%', label: 'Success Rate' },
  { icon: Target, value: '50+', label: 'Test Categories' },
];

const values = [
  {
    title: 'Excellence',
    description: 'We strive for the highest quality in our mock tests, ensuring they match real exam standards and difficulty levels.',
  },
  {
    title: 'Accessibility',
    description: 'Quality education should be accessible to everyone. We provide affordable and free test preparation resources.',
  },
  {
    title: 'Innovation',
    description: 'We continuously improve our platform with the latest technology to provide the best learning experience.',
  },
  {
    title: 'Student Success',
    description: 'Your success is our mission. We provide detailed analytics and insights to help you improve continuously.',
  },
];

export default function AboutPageContent() {
  return (
    <main>
      {/* Breadcrumb */}
      <section className="bg-white border-b">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900">About Us</span>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About TestTitans</h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto">
              Empowering Pakistani students with quality mock tests and comprehensive preparation for entry tests and competitive exams.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              TestTitans was founded with a simple yet powerful mission: to democratize quality test preparation 
              for Pakistani students. We believe that every student deserves access to high-quality mock tests 
              and detailed performance analytics, regardless of their background or financial situation.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you're preparing for MDCAT, ECAT, IBA tests, or government job exams, our comprehensive 
              platform provides the tools, resources, and insights you need to excel. We combine rigorous 
              test creation standards with modern technology to deliver an exceptional learning experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 text-white mb-4">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at TestTitans.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                TestTitans began when our founders, experienced educators and test preparation experts, 
                noticed a significant gap in the Pakistani education market. While students had access to 
                expensive coaching centers, there was a lack of affordable, high-quality online mock test 
                platforms tailored specifically for Pakistani entry tests.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                In 2020, we launched with a vision to bridge this gap. Starting with MDCAT and ECAT tests, 
                we quickly expanded to cover IBA tests, government job exams, and university entry tests. 
                Today, TestTitans serves over 100,000 students across Pakistan, helping them achieve their 
                academic and professional goals.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our commitment to quality, innovation, and student success continues to drive us forward. 
                We're constantly adding new tests, improving our platform, and expanding our reach to help 
                even more students succeed.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

