'use client';

import { motion } from 'framer-motion';
import { GraduationCap, TrendingUp, Target, Clock } from 'lucide-react';
import Button from '@/app/components/common/Button';
import Card from '@/app/components/ui/Card';
import Section from '@/app/components/ui/Section';
import TestCard from '@/app/components/tests/TestCard';
import ScoreChart from '@/app/components/dashboard/ScoreChart';
import { TestAttempt } from '@/app/types/tests';
import MyTestsWidget from '@/app/components/dashboard/MyTestsWidget';

const sampleScoreData = [
  { date: 'Week 1', score: 65 },
  { date: 'Week 2', score: 72 },
  { date: 'Week 3', score: 78 },
  { date: 'Week 4', score: 85 }
];

const sampleAttempts: TestAttempt[] = [
  {
    id: 'attempt_1',
    testId: 'mdcat-001',
    userId: 'user_1',
    score: 156,
    total: 200,
    totalQuestions: 200,
    answers: {},
    startedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString()
  },
  {
    id: 'attempt_2',
    testId: 'ecat-001',
    userId: 'user_1',
    score: 85,
    total: 100,
    totalQuestions: 100,
    answers: {},
    startedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
  }
];

export default function DashboardPage() {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Welcome Back, Ali Khan!</h1>
            <p className="mt-2 text-gray-600 text-lg">Ready for your MDCAT preparation?</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" linkTo="/dashboard/active-tests" className="shadow-md hover:shadow-lg transition-shadow">
              Book Physical Test
            </Button>
            <Button variant="primary" linkTo="/tests" className="shadow-lg hover:shadow-xl transition-shadow">
              Start Free Mock Test
            </Button>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <Card className="bg-linear-to-br from-primary-500 to-primary-600 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16" />
            <div className="p-8 relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold">Tests Completed</h3>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold">3</span>
                <span className="text-primary-100 mb-1">/10 Free Tests</span>
              </div>
              <div className="mt-6 bg-white bg-opacity-20 rounded-full h-2">
                <div className="bg-white rounded-full h-2 w-[30%] shadow-lg" />
              </div>
            </div>
          </Card>

          <Card className="hover:shadow-2xl transition-all duration-300">
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Average Score</h3>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-gray-900">75%</span>
                <span className="text-green-600 font-semibold mb-1 flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  5%
                </span>
              </div>
              <p className="mt-4 text-sm text-gray-500 font-medium">Last 3 attempts</p>
            </div>
          </Card>

          <Card className="hover:shadow-2xl transition-all duration-300">
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Next Test</h3>
              </div>
              <p className="text-sm text-gray-500 font-medium mb-2">Physical Mock Test</p>
              <p className="font-bold text-gray-900 text-lg">Nov 15, 2025 - 9:00 AM</p>
              <p className="text-sm text-gray-600 mt-2">Test City Center, Lahore</p>
            </div>
          </Card>
        </motion.div>

        {/* Performance and Tests Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2"
          >
            <ScoreChart data={sampleScoreData} />
          </motion.div>

          {/* My Test Preparation Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <MyTestsWidget />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Section 
              title="Recommended Tests" 
              subtitle="Based on your performance"
              action={
                <Button variant="outline" linkTo="/tests">View All Tests</Button>
              }
            >
              <div className="grid gap-4">
                <TestCard
                  title="Physics Practice Test"
                  category="MDCAT"
                  difficulty="medium"
                  duration={60}
                  questions={50}
                  bestScore={null}
                  href="/tests/mdcat-physics-01"
                />
                <TestCard
                  title="Biology Full Length"
                  category="MDCAT"
                  difficulty="hard"
                  duration={180}
                  questions={200}
                  bestScore={78}
                  href="/tests/mdcat-bio-01"
                />
              </div>
            </Section>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Section 
              title="Recent Activity" 
              subtitle="Your latest test attempts"
              action={
                <Button variant="outline" linkTo="/tests/results">View History</Button>
              }
            >
              <div className="space-y-4">
                {sampleAttempts.map((attempt) => (
                  <Card key={attempt.id} className="p-5 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 text-lg">{attempt.testId}</h4>
                        <p className="text-sm text-gray-500 mt-1 font-medium">
                          {new Date(attempt.completedAt).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900 text-xl">{attempt.score}/{attempt.total}</p>
                        <p className="text-sm text-primary-600 font-medium">
                          {Math.round((attempt.score / attempt.total) * 100)}%
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Section>
          </motion.div>
        </div>

        {/* Premium Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-linear-to-r from-purple-600 to-indigo-600 text-white overflow-hidden relative">
            <div className="relative p-10">
              <div className="max-w-2xl relative z-10">
                <h2 className="text-3xl font-bold mb-3">Upgrade to Premium</h2>
                <p className="mb-6 text-purple-100 text-lg leading-relaxed">
                  Get unlimited access to all mock tests, detailed analytics, and personalized study plans to excel in your exams.
                </p>
                <Button variant="primary" className="bg-white text-purple-600 hover:bg-gray-50 shadow-xl hover:shadow-2xl transition-all font-semibold px-8 py-3">
                  Upgrade Now - PKR 500/month
                </Button>
              </div>
              <div className="absolute right-0 bottom-0 opacity-10 transform rotate-12">
                <GraduationCap className="w-64 h-64" />
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}