'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ahmed Ali',
    role: 'Medical Student',
    image: 'A',
    rating: 5,
    text: 'TestTitans helped me score 92% in MDCAT. The detailed analytics showed exactly where I needed to improve. Highly recommended!',
    test: 'MDCAT'
  },
  {
    name: 'Fatima Khan',
    role: 'Engineering Student',
    image: 'F',
    rating: 5,
    text: 'I practiced with ECAT mock tests for 3 months and got admission in my dream university. The practice tests were exactly like the real exam.',
    test: 'ECAT'
  },
  {
    name: 'Hassan Malik',
    role: 'IBA Graduate',
    image: 'H',
    rating: 5,
    text: 'The IBA test preparation material was comprehensive and up-to-date. Instant results and performance tracking made my preparation efficient.',
    test: 'IBA'
  },
  {
    name: 'Ayesha Sheikh',
    role: 'CSS Aspirant',
    image: 'A',
    rating: 5,
    text: 'Best platform for CSS preparation! The practice tests cover all subjects comprehensively. The detailed explanations helped me understand concepts better.',
    test: 'CSS'
  },
  {
    name: 'Usman Ali',
    role: 'University Student',
    image: 'U',
    rating: 5,
    text: 'The platform is user-friendly and the mock tests are challenging. My test scores improved significantly after regular practice.',
    test: 'Entry Test'
  },
  {
    name: 'Zainab Hussain',
    role: 'Medical Student',
    image: 'Z',
    rating: 5,
    text: 'Free mock tests with such quality is amazing! The real-time analytics feature helped me identify my weak areas and focus on improvement.',
    test: 'MDCAT'
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-gray-50 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Students Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Read testimonials from thousands of successful students who achieved their goals with TestTitans
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <Quote className="h-8 w-8 text-primary-200" />
              </div>

              <div className="flex items-center mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-yellow-400 fill-yellow-400"
                  />
                ))}
                <span className="ml-2 text-sm text-gray-600">
                  {testimonial.test}
                </span>
              </div>

              <p className="text-gray-700 leading-relaxed">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

