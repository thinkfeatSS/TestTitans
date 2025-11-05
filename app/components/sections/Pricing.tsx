'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import Button from '../common/Button';

const plans = [
  {
    name: 'Free',
    price: '0',
    period: 'Forever',
    description: 'Perfect for getting started',
    features: [
      '5 Mock Tests per month',
      'Basic Analytics',
      'Instant Results',
      'Community Support',
      'Limited Test Categories'
    ],
    limitations: [
      'No Advanced Analytics',
      'No Performance Tracking',
      'No Study Materials'
    ],
    cta: 'Get Started Free',
    popular: false
  },
  {
    name: 'Premium',
    price: '499',
    period: 'per month',
    description: 'Best for serious preparation',
    features: [
      'Unlimited Mock Tests',
      'Advanced Analytics & Insights',
      'Performance Tracking',
      'Detailed Solutions',
      'All Test Categories',
      'Priority Support',
      'Study Materials & Notes',
      'Progress Reports'
    ],
    limitations: [],
    cta: 'Start Premium Trial',
    popular: true
  },
  {
    name: 'Annual',
    price: '4,999',
    period: 'per year',
    description: 'Best value for long-term preparation',
    features: [
      'Everything in Premium',
      'Save 17% vs Monthly',
      'Early Access to New Tests',
      'One-on-One Support',
      'Custom Study Plans',
      'Exam Strategies Workshop'
    ],
    limitations: [],
    cta: 'Choose Annual',
    popular: false,
    savings: true
  }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 bg-white md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the plan that works best for your test preparation needs
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? 'border-2 border-primary-600 shadow-xl scale-105 md:scale-105'
                  : 'border border-gray-200 shadow-md'
              } bg-white`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              {plan.savings && (
                <div className="absolute -top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Save 17%
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-gray-900">
                    Rs. {plan.price}
                  </span>
                  <span className="text-gray-600 ml-2">
                    /{plan.period}
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </div>
                ))}
                {plan.limitations.map((limitation, idx) => (
                  <div key={idx} className="flex items-start opacity-60">
                    <X className="h-5 w-5 text-gray-400 mr-2 shrink-0 mt-0.5" />
                    <span className="text-gray-500 text-sm line-through">
                      {limitation}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                variant={plan.popular ? 'primary' : 'outline'}
                className={`w-full ${plan.popular ? '' : ''}`}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            All plans include a 7-day money-back guarantee
          </p>
          <p className="text-sm text-gray-500">
            Questions? <a href="#contact" className="text-primary-600 hover:underline">Contact us</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

