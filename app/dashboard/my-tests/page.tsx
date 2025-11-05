'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { BookOpen, Clock, FileText, ArrowRight, Trash2, Calendar } from 'lucide-react';
import { useDashboardTests } from '@/app/contexts/DashboardTestsContext';
import Card from '@/app/components/common/Card';
import Button from '@/app/components/common/Button';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function MyTestsPage() {
  const { dashboardTests, removeTest } = useDashboardTests();

  const handleRemove = (id: string) => {
    if (confirm('Are you sure you want to remove this test from your preparation list?')) {
      removeTest(id);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">My Test Preparation</h1>
              <p className="text-gray-600 text-lg">
                Tests you've added for preparation • <span className="font-semibold text-primary-600">{dashboardTests.length}</span> test{dashboardTests.length !== 1 ? 's' : ''}
              </p>
            </div>
            <Link href="/tests">
              <Button className="flex items-center gap-2 px-6 py-3 shadow-lg hover:shadow-xl transition-shadow">
                <BookOpen size={18} />
                <span>Browse All Tests</span>
              </Button>
            </Link>
          </div>

          {dashboardTests.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center py-20"
            >
              <Card className="max-w-lg mx-auto p-8 md:p-12 text-center shadow-xl">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-linear-to-br from-primary-100 to-primary-200 mb-6">
                  <BookOpen className="h-12 w-12 text-primary-600" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">No tests added yet</h3>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  Start building your preparation list by adding tests from the All Tests page. Track your progress and stay organized!
                </p>
                <Link href="/tests">
                  <Button className="w-full md:w-auto px-8 py-3 shadow-lg hover:shadow-xl transition-shadow">
                    Explore Tests
                  </Button>
                </Link>
              </Card>
            </motion.div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dashboardTests.map((test, index) => (
                <motion.div
                  key={test.id}
                  initial="hidden"
                  animate="visible"
                  variants={fadeInUp}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 relative group overflow-hidden">
                    {/* Gradient Background Accent */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-500 to-purple-500" />
                    
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex flex-wrap gap-2">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-linear-to-r from-blue-500 to-blue-600 text-white shadow-sm">
                            {test.categoryName}
                          </span>
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-linear-to-r from-purple-500 to-purple-600 text-white shadow-sm">
                            Preparing
                          </span>
                        </div>
                        <button
                          onClick={() => handleRemove(test.id)}
                          className="opacity-0 group-hover:opacity-100 transition-all duration-200 p-2 hover:bg-red-50 rounded-lg text-red-600 hover:scale-110"
                          title="Remove from dashboard"
                          aria-label="Remove test"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 leading-tight">
                        {test.testName}
                      </h3>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <div className="p-1.5 bg-blue-50 rounded-lg">
                              <FileText size={16} className="text-blue-600" />
                            </div>
                            <span className="font-medium">{test.questions} Questions</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="p-1.5 bg-green-50 rounded-lg">
                              <Clock size={16} className="text-green-600" />
                            </div>
                            <span className="font-medium">{test.duration}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 pt-2 border-t border-gray-100">
                          <Calendar size={14} />
                          <span>Added on {formatDate(test.addedAt)}</span>
                        </div>
                      </div>

                      <Link
                        href={`/tests/${test.categoryId}/${test.testId}/take`}
                        className="block"
                      >
                        <Button className="w-full flex items-center justify-center gap-2 py-3 shadow-md hover:shadow-lg transition-all group">
                          <span className="font-semibold">Start Test</span>
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Quick Stats */}
        {dashboardTests.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-6 md:p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Preparation Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <div className="text-center p-6 bg-linear-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-lg transition-shadow">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{dashboardTests.length}</div>
                  <div className="text-sm font-medium text-gray-700">Total Tests</div>
                </div>
                <div className="text-center p-6 bg-linear-to-br from-green-50 to-green-100 rounded-xl border border-green-200 hover:shadow-lg transition-shadow">
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    {new Set(dashboardTests.map(t => t.categoryName)).size}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Categories</div>
                </div>
                <div className="text-center p-6 bg-linear-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 hover:shadow-lg transition-shadow">
                  <div className="text-4xl font-bold text-purple-600 mb-2">
                    {dashboardTests.reduce((sum, t) => sum + t.questions, 0)}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Total Questions</div>
                </div>
                <div className="text-center p-6 bg-linear-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200 hover:shadow-lg transition-shadow">
                  <div className="text-4xl font-bold text-orange-600 mb-2">
                    {Math.round(dashboardTests.reduce((sum, t) => sum + parseInt(t.duration), 0) / 60)}h
                  </div>
                  <div className="text-sm font-medium text-gray-700">Study Time</div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
