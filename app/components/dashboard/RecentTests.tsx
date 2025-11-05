'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Card from '../ui/Card';
import { TestAttempt } from '@/app/types/tests';
import { ArrowRight, Clock, Target } from 'lucide-react';

interface RecentTestCardProps {
  attempt: TestAttempt;
  index: number;
}

const RecentTestCard = ({ attempt, index }: RecentTestCardProps) => {
  const scorePercent = Math.round((attempt.score / attempt.totalQuestions) * 100);
  const date = new Date(attempt.completedAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={`/tests/${attempt.testId}/results`}>
        <Card className="hover:border-primary-100 cursor-pointer">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Test #{attempt.id.slice(-4)}
              </h4>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-gray-600">
                  <Target size={16} />
                  <span className="text-sm">Score: {scorePercent}%</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock size={16} />
                  <span className="text-sm">Completed: {date}</span>
                </div>
              </div>
            </div>
            <ArrowRight 
              className="text-gray-400 group-hover:text-primary-600 transition-colors"
              size={20}
            />
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};

interface RecentTestsProps {
  attempts: TestAttempt[];
}

const RecentTests = ({ attempts }: RecentTestsProps) => (
  <div className="space-y-4">
    {attempts.map((attempt, index) => (
      <RecentTestCard key={attempt.id} attempt={attempt} index={index} />
    ))}
  </div>
);

export default RecentTests;