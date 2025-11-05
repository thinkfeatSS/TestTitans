'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const blogPosts = [
  {
    id: 1,
    title: 'Complete MDCAT Preparation Guide 2024: Everything You Need to Know',
    excerpt: 'Comprehensive guide covering all aspects of MDCAT preparation, from syllabus breakdown to time management strategies and common pitfalls to avoid.',
    author: 'Dr. Sarah Ahmed',
    date: '2024-01-15',
    readTime: '8 min read',
    category: 'MDCAT',
    image: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'ECAT Physics: Top 10 Topics You Must Master',
    excerpt: 'Focus on these critical physics topics that consistently appear in ECAT exams. Learn proven techniques to solve complex problems quickly and accurately.',
    author: 'Prof. Ali Khan',
    date: '2024-01-12',
    readTime: '6 min read',
    category: 'ECAT',
    image: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    title: 'Time Management Strategies for Entry Tests',
    excerpt: 'Learn how to effectively manage your time during mock tests and real examinations. Tips from top scorers who consistently finish with time to spare.',
    author: 'Amna Hassan',
    date: '2024-01-10',
    readTime: '5 min read',
    category: 'Tips',
    image: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    title: 'IBA Test: A Complete Breakdown of the Admission Process',
    excerpt: 'Everything you need to know about IBA admission tests, from registration to preparation strategies and what to expect on test day.',
    author: 'Zain Malik',
    date: '2024-01-08',
    readTime: '7 min read',
    category: 'IBA',
    image: 'from-orange-500 to-red-500',
  },
  {
    id: 5,
    title: 'How to Analyze Your Mock Test Results Effectively',
    excerpt: 'Don\'t just check your score! Learn how to deeply analyze your test results to identify weak areas and create a targeted improvement plan.',
    author: 'Dr. Fatima Sheikh',
    date: '2024-01-05',
    readTime: '6 min read',
    category: 'Tips',
    image: 'from-indigo-500 to-purple-500',
  },
  {
    id: 6,
    title: 'CSS Exam Preparation: Subject Selection and Strategy',
    excerpt: 'Expert advice on selecting the right subjects for CSS exams and creating an effective preparation strategy that maximizes your chances of success.',
    author: 'Ahmed Raza',
    date: '2024-01-03',
    readTime: '9 min read',
    category: 'Government Jobs',
    image: 'from-teal-500 to-cyan-500',
  },
  {
    id: 7,
    title: 'Common Mistakes Students Make in Entry Tests',
    excerpt: 'Learn from others\' mistakes! Discover the most common errors students make during entry tests and how to avoid them to improve your score.',
    author: 'Maria Iqbal',
    date: '2024-01-01',
    readTime: '5 min read',
    category: 'Tips',
    image: 'from-pink-500 to-rose-500',
  },
  {
    id: 8,
    title: 'NUST Entry Test: Complete Preparation Roadmap',
    excerpt: 'Step-by-step guide to preparing for NUST entry tests, including syllabus coverage, recommended study materials, and practice test strategies.',
    author: 'Usman Ali',
    date: '2023-12-28',
    readTime: '8 min read',
    category: 'University Entry',
    image: 'from-blue-600 to-indigo-600',
  },
  {
    id: 9,
    title: 'Mental Health and Stress Management During Test Preparation',
    excerpt: 'Your mental well-being is crucial for success. Learn effective stress management techniques and maintain a healthy mindset throughout your preparation journey.',
    author: 'Dr. Ayesha Khan',
    date: '2023-12-25',
    readTime: '7 min read',
    category: 'Tips',
    image: 'from-green-600 to-teal-600',
  },
];

const categories = ['All', 'MDCAT', 'ECAT', 'IBA', 'Government Jobs', 'University Entry', 'Tips'];

export default function BlogPageContent() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <main>
      {/* Breadcrumb */}
      <section className="bg-white border-b">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900">Blog</span>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Test Preparation Blog</h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto">
              Expert tips, strategies, and insights to help you ace your entry tests and competitive examinations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow flex flex-col">
                  <div className={`h-48 bg-gradient-to-br ${post.image} rounded-t-xl mb-4`} />
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span className="px-3 py-1 bg-primary-100 text-primary-600 rounded-full font-medium">
                        {post.category}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3 line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <Link
                      href={`/blog/${post.id}`}
                      className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold group"
                    >
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mt-12"
          >
            <Button variant="outline">Load More Articles</Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

