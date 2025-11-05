'use client';

import { motion } from 'framer-motion';
import { Building2, GraduationCap, Award, School } from 'lucide-react';

const partners = [
  {
    name: 'LUMS',
    category: 'University',
    description: 'Lahore University of Management Sciences',
    icon: GraduationCap,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'NUST',
    category: 'University',
    description: 'National University of Sciences & Technology',
    icon: GraduationCap,
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: 'IBA',
    category: 'Institution',
    description: 'Institute of Business Administration',
    icon: Building2,
    color: 'from-green-500 to-emerald-500',
  },
  {
    name: 'GIKI',
    category: 'University',
    description: 'Ghulam Ishaq Khan Institute',
    icon: GraduationCap,
    color: 'from-orange-500 to-red-500',
  },
  {
    name: 'FAST',
    category: 'University',
    description: 'National University of Computing & Emerging Sciences',
    icon: School,
    color: 'from-indigo-500 to-purple-500',
  },
  {
    name: 'NTS',
    category: 'Certification Body',
    description: 'National Testing Service',
    icon: Award,
    color: 'from-teal-500 to-cyan-500',
  },
  {
    name: 'Aga Khan',
    category: 'University',
    description: 'Aga Khan University',
    icon: GraduationCap,
    color: 'from-pink-500 to-rose-500',
  },
  {
    name: 'PIEAS',
    category: 'University',
    description: 'Pakistan Institute of Engineering & Applied Sciences',
    icon: School,
    color: 'from-blue-600 to-indigo-600',
  },
  {
    name: 'UET',
    category: 'University',
    description: 'University of Engineering & Technology',
    icon: Building2,
    color: 'from-green-600 to-teal-600',
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Partners() {
  return (
    <section className="py-16 bg-white md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Partners
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted by leading universities, institutions, and certification bodies across Pakistan
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="flex flex-col items-center justify-center p-6 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300 bg-gray-50 hover:bg-white h-full">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${partner.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <partner.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1 text-center">
                  {partner.name}
                </h3>
                <p className="text-xs text-gray-500 text-center mb-2">
                  {partner.category}
                </p>
                <p className="text-xs text-gray-600 text-center leading-tight">
                  {partner.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-gray-600">
            Trusted by 50+ educational institutions and organizations
          </p>
        </motion.div>
      </div>
    </section>
  );
}

