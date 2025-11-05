'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Card from '../ui/Card';
import Button from '../common/Button';
import { BookOpen, Clock, FileText } from 'lucide-react';
import { Test } from '@/app/types/tests';

interface TestCardProps {
  test: Test;
  index: number;
}

const TestCard = ({ test, index }: TestCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
  >
    <Card className="h-full flex flex-col">
      <div className="flex-1">
        <div className="flex items-center gap-2 text-primary-600 mb-4">
          <BookOpen size={20} />
          <span className="text-sm font-medium">{test.category}</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {test.title}
        </h3>
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Clock size={16} />
            <span className="text-sm">{test.duration} minutes</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FileText size={16} />
            <span className="text-sm">{test.totalQuestions} questions</span>
          </div>
        </div>
      </div>
      <div className="space-y-3 mt-4">
        {test.isPhysical ? (
          <Link href={`/tests/physical/apply?id=${test.id}`} className="block w-full">
            <Button variant="outline" className="w-full">
              Apply Now
            </Button>
          </Link>
        ) : (
          <Link href={`/tests/${test.id}/take`} className="block w-full">
            <Button variant="primary" className="w-full">
              Start Test
            </Button>
          </Link>
        )}
      </div>
    </Card>
  </motion.div>
);

interface TestCategoriesProps {
  tests: Test[];
}

const TestCategories = ({ tests }: TestCategoriesProps) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {tests.map((test, index) => (
      <TestCard key={test.id} test={test} index={index} />
    ))}
  </div>
);

export default TestCategories;