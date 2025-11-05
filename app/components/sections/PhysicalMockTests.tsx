'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { MapPin, Calendar, Users, Award, Clock, CheckCircle } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const benefits = [
  {
    icon: MapPin,
    title: 'Multiple Locations',
    description: 'Physical test centers across major cities in Pakistan'
  },
  {
    icon: Calendar,
    title: 'Regular Sessions',
    description: 'Weekly and monthly mock test sessions available'
  },
  {
    icon: Users,
    title: 'Real Exam Experience',
    description: 'Experience the actual exam environment and conditions'
  },
  {
    icon: Award,
    title: 'Instant Results',
    description: 'Get detailed results and performance analysis immediately'
  },
];

const features = [
  'Authentic exam environment with invigilators',
  'Real-time performance feedback',
  'Detailed solutions and explanations',
  'Compare your score with other participants',
  'Group discussion sessions available',
  'Flexible timing options',
];

export default function PhysicalMockTests() {
  return (
    <section className="py-16 bg-gray-50 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Physical Mock Tests
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Experience real exam conditions with our physical mock tests conducted at dedicated test centers across Pakistan. 
            Get the authentic exam feel and improve your time management skills.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full text-center hover:shadow-xl transition-shadow">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 text-white mb-4">
                  <benefit.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Features and CTA */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What You Get</h3>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <motion.li
                    key={feature}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    transition={{ delay: 0.5 + (index * 0.1) }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </Card>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <Card className="bg-gradient-to-br from-primary-600 to-primary-700 text-white">
              <Clock className="h-16 w-16 mx-auto mb-6 text-white opacity-90" />
              <h3 className="text-2xl font-bold mb-4">Ready to Experience Real Exam Conditions?</h3>
              <p className="text-lg text-gray-100 mb-8">
                Register for our next physical mock test session. Limited seats available!
              </p>
              <div className="space-y-4">
                <Link href="/physical-mock-tests">
                  <Button variant="outline" className="bg-white text-primary-600 hover:bg-gray-100 w-full">
                    View Schedule & Register
                  </Button>
                </Link>
                <p className="text-sm text-gray-200">
                  Available in Karachi, Lahore, Islamabad, and more cities
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

