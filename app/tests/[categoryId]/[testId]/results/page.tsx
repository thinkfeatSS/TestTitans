'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Award, Clock, Target, TrendingUp } from 'lucide-react';
import Button from '@/app/components/common/Button';
import Card from '@/app/components/ui/Card';
import Loading from '@/app/components/common/Loading';
import { formatTime, calculatePercentage, isPassing } from '@/app/lib/testUtils';
import type { TestAttempt, Question } from '@/app/types/tests';

interface ResultsPageProps {
  params: Promise<{
    categoryId: string;
    testId: string;
  }>;
}

interface ResultsData {
  success: boolean;
  attempt: TestAttempt;
  questions: Question[];
  test: {
    id: string;
    title: string;
    category: string;
    duration: number;
    totalQuestions: number;
  };
}

export default function ResultsPage({ params }: ResultsPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const attemptId = searchParams.get('attempt');
  
  const [resolvedParams, setResolvedParams] = useState<{ categoryId: string; testId: string } | null>(null);
  const [results, setResults] = useState<ResultsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Resolve params
  useEffect(() => {
    params.then(setResolvedParams);
  }, [params]);

  useEffect(() => {
    if (!resolvedParams || !attemptId) return;

    const fetchResults = async () => {
      try {
        const response = await fetch(
          `/api/tests/${resolvedParams.categoryId}/${resolvedParams.testId}/results?attempt=${attemptId}`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch results');
        }

        const data = await response.json();
        
        if (data.success) {
          setResults(data);
        } else {
          throw new Error(data.error || 'Failed to load results');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchResults();
  }, [resolvedParams, attemptId]);

  if (isLoading) {
    return <Loading message="Loading your results..." fullScreen />;
  }

  if (error || !results) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <Card className="max-w-md w-full p-8 text-center">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error Loading Results</h2>
          <p className="text-gray-600 mb-6">{error || 'Results not found'}</p>
          <Button onClick={() => router.push('/dashboard')} variant="primary">
            Back to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  const { attempt, questions, test } = results;
  const scorePercentage = calculatePercentage(attempt.score, attempt.total);
  const passing = isPassing(scorePercentage, 60);
  const timeSpentFormatted = attempt.timeSpent ? formatTime(attempt.timeSpent) : 'N/A';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Results Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <Award className={`w-20 h-20 mx-auto mb-4 ${passing ? 'text-green-500' : 'text-orange-500'}`} />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {passing ? 'Congratulations! 🎉' : 'Keep Practicing! 💪'}
          </h1>
          <p className="text-lg text-gray-600 mb-2">{test.title}</p>
          <p className="text-gray-500">
            {passing 
              ? "You've successfully passed the test!" 
              : "You'll do better next time!"}
          </p>
        </motion.div>

        {/* Score Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-6 text-center">
              <Target className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="text-gray-600 text-sm mb-1">Score</p>
              <p className="text-3xl font-bold text-gray-900">{scorePercentage}%</p>
              <p className="text-sm text-gray-500">{attempt.score}/{attempt.total}</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-6 text-center">
              <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-gray-600 text-sm mb-1">Correct</p>
              <p className="text-3xl font-bold text-green-600">{attempt.score}</p>
              <p className="text-sm text-gray-500">answers</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-6 text-center">
              <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="text-gray-600 text-sm mb-1">Incorrect</p>
              <p className="text-3xl font-bold text-red-600">
                {attempt.totalQuestions - attempt.score}
              </p>
              <p className="text-sm text-gray-500">answers</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6 text-center">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-gray-600 text-sm mb-1">Time Taken</p>
              <p className="text-3xl font-bold text-blue-600">{timeSpentFormatted}</p>
              <p className="text-sm text-gray-500">minutes</p>
            </Card>
          </motion.div>
        </div>

        {/* Performance Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className={`p-6 mb-8 border-l-4 ${passing ? 'border-green-500 bg-green-50' : 'border-orange-500 bg-orange-50'}`}>
            <div className="flex items-center gap-3">
              <TrendingUp className={`w-6 h-6 ${passing ? 'text-green-600' : 'text-orange-600'}`} />
              <div>
                <p className={`font-bold ${passing ? 'text-green-900' : 'text-orange-900'}`}>
                  {passing ? 'Passed' : 'Not Passed'}
                </p>
                <p className={`text-sm ${passing ? 'text-green-700' : 'text-orange-700'}`}>
                  {passing 
                    ? `You scored ${scorePercentage}% which is above the passing threshold of 60%` 
                    : `You need 60% to pass. You scored ${scorePercentage}%`}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Questions Review */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Answer Review</h2>
            <div className="space-y-6">
              {questions?.map((question: Question, index: number) => {
                const userAnswerData = attempt.answers[question.id];
                const userAnswer = userAnswerData?.selectedOption ?? null;
                const isCorrect = userAnswerData?.isCorrect ?? false;

                return (
                  <div key={question.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <div className="flex items-start gap-3 mb-3">
                      <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {index + 1}
                      </span>
                      <div className="flex-1">
                        <p className="text-gray-900 font-medium mb-3">{question.text}</p>
                        <div className="space-y-2">
                          {question.options.map((option: string, optIndex: number) => {
                            const isUserAnswer = userAnswer === optIndex;
                            const isCorrectAnswer = question.correctOption === optIndex;

                            return (
                              <div
                                key={optIndex}
                                className={`p-3 rounded-lg border-2 transition-colors ${
                                  isCorrectAnswer
                                    ? 'border-green-500 bg-green-50'
                                    : isUserAnswer && !isCorrectAnswer
                                    ? 'border-red-500 bg-red-50'
                                    : 'border-gray-200 bg-white'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className={`${
                                    isCorrectAnswer ? 'text-green-900 font-medium' : 
                                    isUserAnswer ? 'text-red-900 font-medium' : 
                                    'text-gray-700'
                                  }`}>
                                    {String.fromCharCode(65 + optIndex)}. {option}
                                  </span>
                                  {isCorrectAnswer && (
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs text-green-600 font-medium">Correct</span>
                                      <CheckCircle className="w-5 h-5 text-green-600" />
                                    </div>
                                  )}
                                  {isUserAnswer && !isCorrectAnswer && (
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs text-red-600 font-medium">Your Answer</span>
                                      <XCircle className="w-5 h-5 text-red-600" />
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        {question.explanation && (
                          <div className="mt-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <p className="text-sm text-blue-900">
                              <strong className="font-semibold">Explanation:</strong> {question.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            variant="outline"
            onClick={() => resolvedParams && router.push(`/tests/${resolvedParams.categoryId}/${resolvedParams.testId}/take`)}
          >
            Retake Test
          </Button>
          <Button
            variant="primary"
            onClick={() => router.push('/dashboard')}
          >
            Back to Dashboard
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push('/tests')}
          >
            Browse More Tests
          </Button>
        </motion.div>
      </div>
    </div>
  );
}