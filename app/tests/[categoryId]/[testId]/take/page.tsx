'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, ArrowLeft, ArrowRight } from 'lucide-react';
import Timer from '@/app/components/tests/Timer';
import QuestionCard from '@/app/components/tests/QuestionCard';
import Button from '@/app/components/common/Button';
import { Question, Test } from '@/app/types/tests';
import { TEST_CONFIG, ERROR_MESSAGES } from '@/app/lib/constants';

interface TestPageProps {
  params: Promise<{ 
    categoryId: string;
    testId: string;
  }>;
}

export default function TestPage({ params }: TestPageProps) {
  const router = useRouter();
  const [resolvedParams, setResolvedParams] = useState<{ categoryId: string; testId: string } | null>(null);
  const [test, setTest] = useState<Test | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [showWarning, setShowWarning] = useState(false);
  const [windowSwitchCount, setWindowSwitchCount] = useState(0);
  const autoSaveInterval = useRef<NodeJS.Timeout | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Resolve params
  useEffect(() => {
    params.then(setResolvedParams);
  }, [params]);

  // Enter fullscreen
  const enterFullScreen = useCallback(async () => {
    try {
      if (containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
        setIsFullScreen(true);
      }
    } catch (error) {
      setShowWarning(true);
    }
  }, []);

  // Auto-save answers
  const saveAnswers = useCallback(async () => {
    if (!resolvedParams) return;
    
    try {
      await fetch(`/api/tests/${resolvedParams.categoryId}/${resolvedParams.testId}/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers })
      });
      setLastSaved(new Date());
    } catch (error) {
      // Silent fail for auto-save
    }
  }, [resolvedParams, answers]);

  // Setup auto-save
  useEffect(() => {
    if (!resolvedParams || Object.keys(answers).length === 0) return;
    
    autoSaveInterval.current = setInterval(saveAnswers, TEST_CONFIG.AUTO_SAVE_INTERVAL);
    return () => {
      if (autoSaveInterval.current) {
        clearInterval(autoSaveInterval.current);
      }
    };
  }, [saveAnswers, resolvedParams, answers]);

  // Prevent leaving fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && isFullScreen) {
        setShowWarning(true);
        enterFullScreen();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [isFullScreen, enterFullScreen]);

  // Handle visibility change
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setWindowSwitchCount(prev => prev + 1);
        setShowWarning(true);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Prevent right-click and copy-paste
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'v')) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Fetch test data
  useEffect(() => {
    if (!resolvedParams) return;
    
    const fetchTest = async () => {
      try {
        const response = await fetch(`/api/tests/${resolvedParams.categoryId}/${resolvedParams.testId}`);
        const data = await response.json();
        if (data.success) {
          setTest(data.meta);
          setQuestions(data.questions);
        } else {
          throw new Error(data.error || ERROR_MESSAGES.TEST_NOT_FOUND);
        }
      } catch (error) {
        // Handle error silently or show error UI
      } finally {
        setIsLoading(false);
      }
    };

    fetchTest();
  }, [resolvedParams]);

  // Handle leaving page
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  const handleAnswer = (optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestion].id]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!confirm('Are you sure you want to submit your test?') || !resolvedParams) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/tests/${resolvedParams.categoryId}/${resolvedParams.testId}/attempt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers })
      });

      const data = await response.json();
      if (data.success) {
        router.push(`/tests/${resolvedParams.categoryId}/${resolvedParams.testId}/results?attempt=${data.attempt.id}`);
      } else {
        throw new Error(data.error || ERROR_MESSAGES.SUBMISSION_FAILED);
      }
    } catch (error) {
      alert(ERROR_MESSAGES.SUBMISSION_FAILED);
      setIsSubmitting(false);
    }
  };

  const handleTimeUp = () => {
    alert('Time is up! Submitting your test...');
    handleSubmit();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading test...</p>
        </div>
      </div>
    );
  }

  if (!test || !questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Test not found</h1>
          <p className="text-gray-600 mb-4">The test you're looking for doesn't exist.</p>
          <Button variant="primary" onClick={() => router.push('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <main ref={containerRef} className="min-h-screen bg-gray-50">
      {/* Warning Message */}
      <AnimatePresence>
        {showWarning && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 right-4 z-50 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg shadow-lg"
          >
            <div className="flex items-center">
              <AlertTriangle className="mr-2" />
              <span>Warning: Please stay in fullscreen mode and don't switch tabs.</span>
              <button 
                onClick={() => setShowWarning(false)}
                className="ml-4 text-red-700 hover:text-red-800"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky header */}
      <div className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">{test.title}</h1>
              <p className="text-sm text-gray-600">
                Question {currentQuestion + 1} of {questions.length}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Timer 
                duration={test.duration} 
                onTimeUp={handleTimeUp} 
              />
              <Button
                variant="primary"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Test'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Question area */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        <QuestionCard
          question={questions[currentQuestion]}
          selectedAnswer={answers[questions[currentQuestion].id]}
          onAnswer={handleAnswer}
        />

        {/* Navigation buttons */}
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Previous
          </Button>
          <Button
            variant="outline"
            onClick={handleNext}
            disabled={currentQuestion === questions.length - 1}
            className="flex items-center gap-2"
          >
            Next
            <ArrowRight size={20} />
          </Button>
        </div>

        {/* Progress bar */}
        <div className="mt-8 bg-gray-200 rounded-full h-2 overflow-hidden">
          <motion.div
            className="h-full bg-primary-600"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </main>
  );
}