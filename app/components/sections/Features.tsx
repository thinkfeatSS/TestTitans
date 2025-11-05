'use client';

import { motion } from 'framer-motion';
import { BarChart2, Clock, Layout, Smartphone, Brain, Users } from 'lucide-react';

const features = [
  {
    icon: BarChart2,
    title: 'Real-Time Analytics',
    description: 'Track your progress with instant performance insights and detailed analytics'
  },
  {
    icon: Clock,
    title: 'Timed Tests',
    description: 'Practice under authentic exam conditions with accurate timing'
  },
  {
    icon: Layout,
    title: 'Smart Practice',
    description: 'Adaptive system that focuses on improving your weak areas'
  },
  {
    icon: Smartphone,
    title: 'Multi-Device',
    description: 'Seamless experience across mobile, tablet, and desktop devices'
  },
  {
    icon: Brain,
    title: 'Expert Content',
    description: 'Questions crafted by subject experts matching exam patterns'
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Join fellow test-takers and share preparation strategies'
  }
] as const;

const fadeInUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Features() {
  return (
    <section className="py-16 bg-white md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.h2
            variants={fadeInUpVariant}
            className="text-3xl font-bold text-gray-900 md:text-4xl mb-4"
          >
            Why Students Love Us
          </motion.h2>
          <motion.p
            variants={fadeInUpVariant}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Discover how our platform helps thousands achieve better results
          </motion.p>
        </motion.header>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariant}
              transition={{ delay: index * 0.1 }}
              className="flex items-start space-x-4 p-6 rounded-xl hover:bg-gray-50"
            >
              <div className="shrink-0">
                <Icon className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {title}
                </h3>
                <p className="text-gray-600">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
