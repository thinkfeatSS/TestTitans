'use client';

import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import Card from '../common/Card';

const blogPosts = [
  {
    title: '10 Tips to Ace Your MDCAT Exam',
    excerpt: 'Learn proven strategies and tips from top performers to excel in your MDCAT exam preparation.',
    date: 'March 15, 2024',
    category: 'MDCAT',
    readTime: '5 min read',
    image: 'M'
  },
  {
    title: 'How to Prepare for ECAT: Complete Guide',
    excerpt: 'A comprehensive guide covering everything you need to know about ECAT preparation and exam patterns.',
    date: 'March 10, 2024',
    category: 'ECAT',
    readTime: '7 min read',
    image: 'E'
  },
  {
    title: 'Understanding IBA Test Format 2024',
    excerpt: 'Get insights into the latest IBA test format, question types, and scoring methodology for better preparation.',
    date: 'March 5, 2024',
    category: 'IBA',
    readTime: '6 min read',
    image: 'I'
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function BlogPreview() {
  return (
    <section id="blog" className="py-16 bg-gray-50 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Latest Blog Posts
            </h2>
            <p className="text-lg text-gray-600">
              Stay updated with expert tips, strategies, and exam insights
            </p>
          </div>
          <button className="hidden md:flex items-center text-primary-600 hover:text-primary-700 font-semibold transition-colors">
            View All Posts
            <ArrowRight className="ml-2" size={20} />
          </button>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow cursor-pointer group">
                <div className="h-48 bg-gradient-to-br from-primary-600 to-primary-700 rounded-t-xl flex items-center justify-center mb-4 group-hover:from-primary-700 group-hover:to-primary-800 transition-all">
                  <span className="text-6xl font-bold text-white opacity-30">
                    {post.image}
                  </span>
                </div>
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-200">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {post.date}
                  </div>
                  <span>{post.readTime}</span>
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
          transition={{ delay: 0.4 }}
          className="text-center mt-8 md:hidden"
        >
          <button className="flex items-center justify-center mx-auto text-primary-600 hover:text-primary-700 font-semibold transition-colors">
            View All Posts
            <ArrowRight className="ml-2" size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

