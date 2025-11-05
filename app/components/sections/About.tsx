'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award, Target, BookOpen } from 'lucide-react';
import Link from 'next/link';

const stats = [
  { icon: GraduationCap, value: '50,000+', label: 'Students Enrolled' },
  { icon: Award, value: '98%', label: 'Success Rate' },
  { icon: Target, value: '100+', label: 'Test Categories' },
  { icon: BookOpen, value: '10,000+', label: 'Practice Questions' },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function About() {
  return (
    <section id="about" className="py-16 bg-white md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              About TestTitans
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              TestTitans is Pakistan's leading platform for entry test preparation. 
              We provide comprehensive mock exams for MDCAT, ECAT, IBA, and government 
              job tests to help students achieve their academic and career goals.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our platform offers real-time analytics, detailed performance insights, 
              and expert-curated questions that match actual exam patterns. Join thousands 
              of successful students who have improved their scores with TestTitans.
            </p>
            <div className="pt-4">
              <Link href={`/about`} className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                Learn More →
              </Link>
            </div>
          </motion.div>

          {/* Right Stats */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map(({ icon: Icon, value, label }, index) => (
              <motion.div
                key={label}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <Icon className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {value}
                </div>
                <div className="text-sm text-gray-600">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

