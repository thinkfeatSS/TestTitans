'use client';

import { useState, useEffect, useCallback } from 'react';
import { Question, Test, TestAttempt } from '@/app/types/tests';
import { get, post } from '@/app/lib/api';

interface UseTestOptions {
  categoryId: string;
  testId: string;
  autoSave?: boolean;
  autoSaveInterval?: number;
}

export function useTest({ categoryId, testId, autoSave = true, autoSaveInterval = 30000 }: UseTestOptions) {
  const [test, setTest] = useState<Test | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Fetch test data
  useEffect(() => {
    const fetchTest = async () => {
      const result = await get<{ meta: Test; questions: Question[] }>(
        `/api/tests/${categoryId}/${testId}`
      );

      if (result.success && result.data) {
        setTest(result.data.meta);
        setQuestions(result.data.questions);
      } else {
        setError(result.error || 'Failed to load test');
      }
      setIsLoading(false);
    };

    fetchTest();
  }, [categoryId, testId]);

  // Auto-save answers
  const saveAnswers = useCallback(async () => {
    if (Object.keys(answers).length === 0) return;

    const result = await post(`/api/tests/${categoryId}/${testId}/save`, { answers });
    if (result.success) {
      setLastSaved(new Date());
    }
  }, [categoryId, testId, answers]);

  // Setup auto-save
  useEffect(() => {
    if (!autoSave || Object.keys(answers).length === 0) return;

    const interval = setInterval(saveAnswers, autoSaveInterval);
    return () => clearInterval(interval);
  }, [autoSave, autoSaveInterval, saveAnswers, answers]);

  // Answer question
  const answerQuestion = useCallback((questionId: string, optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  }, []);

  // Navigate questions
  const nextQuestion = useCallback(() => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  }, [currentQuestion, questions.length]);

  const previousQuestion = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  }, [currentQuestion]);

  const goToQuestion = useCallback((index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentQuestion(index);
    }
  }, [questions.length]);

  // Submit test
  const submitTest = useCallback(async (): Promise<TestAttempt | null> => {
    const result = await post<{ attempt: TestAttempt }>(
      `/api/tests/${categoryId}/${testId}/attempt`,
      { answers }
    );

    if (result.success && result.data) {
      return result.data.attempt;
    }
    return null;
  }, [categoryId, testId, answers]);

  // Calculate progress
  const progress = {
    answered: Object.keys(answers).length,
    total: questions.length,
    percentage: questions.length > 0 
      ? Math.round((Object.keys(answers).length / questions.length) * 100) 
      : 0
  };

  return {
    test,
    questions,
    answers,
    currentQuestion,
    isLoading,
    error,
    lastSaved,
    progress,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    goToQuestion,
    submitTest,
    saveAnswers
  };
}