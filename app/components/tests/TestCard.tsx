'use client';

import { Clock, Users, TrendingUp, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { TestDifficulty } from '@/app/types/tests';

interface TestCardProps {
  title: string;
  category: string;
  difficulty: TestDifficulty;
  duration: number;
  questions: number;
  bestScore: number | null;
  href: string;
}

const difficultyColors = {
  easy: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  hard: 'bg-red-100 text-red-700'
};

export default function TestCard({
  title,
  category,
  difficulty,
  duration,
  questions,
  bestScore,
  href
}: TestCardProps) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-white rounded-xl border border-gray-200 hover:border-primary-500 hover:shadow-lg transition-all duration-200"
      >
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-medium text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500">{category}</p>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${difficultyColors[difficulty]}`}>
              {difficulty}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4" />
              <span>{duration} mins</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="w-4 h-4" />
              <span>{questions} questions</span>
            </div>
          </div>

          {bestScore !== null && (
            <div className="mt-4 flex items-center gap-2 text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">Best Score: {bestScore}%</span>
            </div>
          )}

          <div className="mt-4 flex items-center justify-end text-primary-600 font-medium">
            <span className="text-sm">Start Test</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}