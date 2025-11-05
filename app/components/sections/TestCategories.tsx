'use client';

import { motion } from 'framer-motion';
import { Stethoscope, Computer, Building, Briefcase, BookOpen, FileText } from 'lucide-react';
import Card from '../common/Card';
import Link from 'next/link';

const categories = [
  {
    icon: Stethoscope,
    title: 'MDCAT',
    description: 'Medical and Dental College Admission Test preparation with comprehensive mock exams',
    tests: '50+ Tests',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Computer,
    title: 'ECAT',
    description: 'Engineering College Admission Test practice tests with detailed solutions',
    tests: '40+ Tests',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Building,
    title: 'IBA Test',
    description: 'Institute of Business Administration entry test preparation materials',
    tests: '30+ Tests',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Briefcase,
    title: 'Government Jobs',
    description: 'CSS, PMS, and other government job test preparation resources',
    tests: '60+ Tests',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: BookOpen,
    title: 'University Entry',
    description: 'Various university entry test mock exams and practice materials',
    tests: '45+ Tests',
    color: 'from-indigo-500 to-purple-500'
  },
  {
    icon: FileText,
    title: 'NTS Tests',
    description: 'National Testing Service exam preparation with instant results',
    tests: '35+ Tests',
    color: 'from-teal-500 to-cyan-500'
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function TestCategories() {
  return (
    <section id="tests" className="py-16 bg-gray-50 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Test Categories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from a wide range of entry tests and practice exams designed 
            to help you succeed
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}>
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {category.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-sm font-medium text-primary-600">
                    {category.tests}
                  </span>
                  <button className="text-primary-600 hover:text-primary-700 font-semibold text-sm transition-colors">
                    View Tests →
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
              <div className="pt-4">
              <Link href={`/tests`} className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                Learn More →
              </Link>
            </div>
      </div>
    </section>
  );
}

