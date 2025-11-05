'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Stethoscope, Computer, Building, Briefcase, BookOpen, FileText, Search, Filter, Clock, ArrowRight, X, Plus, Check } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import { useDashboardTests } from '@/app/contexts/DashboardTestsContext';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const testCategories = [
  {
    icon: Stethoscope,
    name: 'MDCAT',
    count: 50,
    description: 'Medical and Dental College Admission Test preparation',
    color: 'from-blue-500 to-cyan-500',
    tests: [
      { name: 'MDCAT Physics Full Mock Test', questions: 68, duration: '120 min' },
      { name: 'MDCAT Chemistry Practice Test', questions: 68, duration: '120 min' },
      { name: 'MDCAT Biology Comprehensive', questions: 68, duration: '120 min' },
      { name: 'MDCAT English & Logical Reasoning', questions: 68, duration: '120 min' },
    ],
  },
  {
    icon: Computer,
    name: 'ECAT',
    count: 40,
    description: 'Engineering College Admission Test practice tests',
    color: 'from-purple-500 to-pink-500',
    tests: [
      { name: 'ECAT Mathematics Mock Test', questions: 100, duration: '120 min' },
      { name: 'ECAT Physics Practice Test', questions: 100, duration: '120 min' },
      { name: 'ECAT Chemistry Full Test', questions: 100, duration: '120 min' },
      { name: 'ECAT English & Computer', questions: 100, duration: '120 min' },
    ],
  },
  {
    icon: Building,
    name: 'IBA Test',
    count: 30,
    description: 'Institute of Business Administration entry tests',
    color: 'from-green-500 to-emerald-500',
    tests: [
      { name: 'IBA Undergraduate Test', questions: 100, duration: '120 min' },
      { name: 'IBA Graduate Test', questions: 100, duration: '120 min' },
      { name: 'IBA Mathematics Section', questions: 50, duration: '60 min' },
      { name: 'IBA English Section', questions: 50, duration: '60 min' },
    ],
  },
  {
    icon: Briefcase,
    name: 'Government Jobs',
    count: 60,
    description: 'CSS, PMS, and other government job tests',
    color: 'from-orange-500 to-red-500',
    tests: [
      { name: 'CSS General Science', questions: 50, duration: '60 min' },
      { name: 'CSS Current Affairs', questions: 50, duration: '60 min' },
      { name: 'CSS English Essay', questions: 1, duration: '180 min' },
      { name: 'PMS Political Science', questions: 50, duration: '60 min' },
    ],
  },
  {
    icon: BookOpen,
    name: 'University Entry',
    count: 45,
    description: 'Various university entry test mock exams',
    color: 'from-indigo-500 to-purple-500',
    tests: [
      { name: 'LUMS Entry Test', questions: 100, duration: '120 min' },
      { name: 'NUST Entry Test', questions: 100, duration: '120 min' },
      { name: 'GIKI Admission Test', questions: 100, duration: '120 min' },
      { name: 'FAST Entry Test', questions: 100, duration: '120 min' },
    ],
  },
  {
    icon: FileText,
    name: 'NTS Tests',
    count: 35,
    description: 'National Testing Service exam preparation',
    color: 'from-teal-500 to-cyan-500',
    tests: [
      { name: 'NTS GAT General', questions: 100, duration: '120 min' },
      { name: 'NTS GAT Subject', questions: 100, duration: '120 min' },
      { name: 'NTS Teaching Tests', questions: 100, duration: '120 min' },
      { name: 'NTS Engineering Tests', questions: 100, duration: '120 min' },
    ],
  },
];

export default function AllTestsPageContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'duration' | 'questions'>('name');
  const { addTest, removeTest, isTestAdded } = useDashboardTests();

  // Filter and search logic
  const filteredCategories = useMemo(() => {
    return testCategories
      .map(category => {
        // Filter tests within category based on search
        const filteredTests = category.tests.filter(test => {
          const matchesSearch = searchQuery.trim() === '' || 
            test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            category.name.toLowerCase().includes(searchQuery.toLowerCase());
          
          return matchesSearch;
        });

        // Sort tests
        const sortedTests = [...filteredTests].sort((a, b) => {
          if (sortBy === 'name') {
            return a.name.localeCompare(b.name);
          } else if (sortBy === 'duration') {
            return parseInt(a.duration) - parseInt(b.duration);
          } else {
            return a.questions - b.questions;
          }
        });

        return {
          ...category,
          tests: sortedTests
        };
      })
      // Filter categories
      .filter(category => {
        const hasTests = category.tests.length > 0;
        const matchesCategory = selectedCategories.length === 0 || 
          selectedCategories.includes(category.name);
        
        return hasTests && matchesCategory;
      });
  }, [searchQuery, selectedCategories, sortBy]);

  // Toggle category filter
  const toggleCategory = (categoryName: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryName)
        ? prev.filter(c => c !== categoryName)
        : [...prev, categoryName]
    );
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSortBy('name');
  };

  // Count total filtered tests
  const totalFilteredTests = filteredCategories.reduce((sum, cat) => sum + cat.tests.length, 0);

  // Handle add/remove test from dashboard
  const handleToggleDashboard = (
    categoryId: number,
    testId: number,
    categoryName: string,
    testName: string,
    questions: number,
    duration: string
  ) => {
    const testKey = `${categoryId}-${testId}`;
    const isAdded = isTestAdded(categoryId, testId);

    if (isAdded) {
      removeTest(testKey);
    } else {
      addTest({
        id: testKey,
        categoryId,
        testId,
        categoryName,
        testName,
        questions,
        duration,
        addedAt: new Date().toISOString()
      });
    }
  };

  return (
    <main>
      {/* Breadcrumb */}
      <section className="bg-white border-b">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900">All Tests</span>
          </nav>
        </div>
      </section>

      {/* Page Header */}
      <section className="bg-linear-to-br from-primary-600 via-primary-700 to-purple-700 py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">All Tests</h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto">
              Explore our complete catalog of 500+ mock tests for entry exams and competitive tests in Pakistan.
            </p>
            {totalFilteredTests < testCategories.reduce((sum, cat) => sum + cat.tests.length, 0) && (
              <p className="text-sm text-gray-200 mt-2">
                Showing {totalFilteredTests} of {testCategories.reduce((sum, cat) => sum + cat.tests.length, 0)} tests
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search tests by name or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-6 py-3 border rounded-xl transition-all ${
                showFilters || selectedCategories.length > 0
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Filter className="h-5 w-5" />
              <span>Filter</span>
              {selectedCategories.length > 0 && (
                <span className="ml-1 px-2 py-0.5 bg-primary-500 text-white text-xs rounded-full">
                  {selectedCategories.length}
                </span>
              )}
            </button>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'duration' | 'questions')}
              className="px-6 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
            >
              <option value="name">Sort by Name</option>
              <option value="duration">Sort by Duration</option>
              <option value="questions">Sort by Questions</option>
            </select>
          </div>

          {/* Filter Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-4 p-4 border border-gray-200 rounded-xl bg-gray-50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-gray-700">Filter by Category</h3>
                    {selectedCategories.length > 0 && (
                      <button
                        onClick={clearFilters}
                        className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {testCategories.map((category) => (
                      <button
                        key={category.name}
                        onClick={() => toggleCategory(category.name)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedCategories.includes(category.name)
                            ? 'bg-primary-500 text-white shadow-md'
                            : 'bg-white text-gray-700 border border-gray-300 hover:border-primary-300'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Active Filters Display */}
          {(searchQuery || selectedCategories.length > 0) && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-600">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                  Search: "{searchQuery}"
                  <button
                    onClick={() => setSearchQuery('')}
                    className="hover:bg-primary-200 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {selectedCategories.map((cat) => (
                <span
                  key={cat}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                >
                  {cat}
                  <button
                    onClick={() => toggleCategory(cat)}
                    className="hover:bg-primary-200 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
              <button
                onClick={clearFilters}
                className="text-sm text-gray-600 hover:text-primary-600 underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Test Categories */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          {filteredCategories.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-4">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No tests found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search or filters to find what you're looking for.
              </p>
              <Button onClick={clearFilters}>Clear Filters</Button>
            </motion.div>
          ) : (
            <div className="space-y-16">
              {filteredCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ delay: categoryIndex * 0.1 }}
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`w-16 h-16 rounded-xl bg-linear-to-br ${category.color} flex items-center justify-center`}>
                      <category.icon className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">{category.name}</h2>
                      <p className="text-gray-600">
                        {category.description} • {category.tests.length} Test{category.tests.length !== 1 ? 's' : ''} 
                        {searchQuery || selectedCategories.length > 0 ? ' (Filtered)' : ' Available'}
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.tests.map((test, testIndex) => (
                      <motion.div
                        key={test.name}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        transition={{ delay: (categoryIndex * 0.1) + (testIndex * 0.05) }}
                      >
                        <Card className="h-full hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
                          {/* Top gradient accent */}
                          <div className={`absolute top-0 left-0 w-full h-1 bg-linear-to-r ${category.color}`} />
                          
                          <div className="pt-4">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex flex-wrap gap-2">
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-linear-to-r ${category.color} text-white shadow-sm`}>
                                  {category.name}
                                </span>
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-linear-to-r from-green-500 to-emerald-500 text-white shadow-sm">
                                  Free
                                </span>
                              </div>
                            </div>
                            
                            <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors line-clamp-2">
                              {test.name}
                            </h3>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-100">
                              <div className="flex items-center gap-2 font-medium">
                                <div className="p-1.5 bg-blue-100 rounded-lg">
                                  <FileText size={14} className="text-blue-600" />
                                </div>
                                <span>{test.questions} Questions</span>
                              </div>
                              <div className="flex items-center gap-2 font-medium">
                                <div className="p-1.5 bg-purple-100 rounded-lg">
                                  <Clock size={14} className="text-purple-600" />
                                </div>
                                <span>{test.duration}</span>
                              </div>
                            </div>
                            
                            <div className="space-y-3">
                              <Link
                                href={`/tests/${testCategories.findIndex(c => c.name === category.name) + 1}/${
                                  testCategories.find(c => c.name === category.name)?.tests.findIndex(t => t.name === test.name)! + 1
                                }/take`}
                                className="block"
                              >
                                <Button className="w-full flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow font-semibold">
                                  <span>Attempt Now</span>
                                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </Button>
                              </Link>
                              
                              {(() => {
                                const categoryId = testCategories.findIndex(c => c.name === category.name) + 1;
                                const testId = testCategories.find(c => c.name === category.name)?.tests.findIndex(t => t.name === test.name)! + 1;
                                const isAdded = isTestAdded(categoryId, testId);
                                
                                return (
                                  <button
                                    onClick={() => handleToggleDashboard(
                                      categoryId,
                                      testId,
                                      category.name,
                                      test.name,
                                      test.questions,
                                      test.duration
                                    )}
                                    className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all ${
                                      isAdded
                                        ? 'bg-linear-to-r from-green-50 to-emerald-50 text-green-700 border-2 border-green-300 hover:border-green-400 shadow-sm'
                                        : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                                    }`}
                                  >
                                    {isAdded ? (
                                      <>
                                        <Check size={16} className="animate-in zoom-in" />
                                        <span>Added to Dashboard</span>
                                      </>
                                    ) : (
                                      <>
                                        <Plus size={16} />
                                        <span>Add to Dashboard</span>
                                      </>
                                    )}
                                  </button>
                                );
                              })()}
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  {category.tests.length >= 4 && (
                    <div className="mt-6 text-center">
                      <Button variant="outline">View All {category.name} Tests</Button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

