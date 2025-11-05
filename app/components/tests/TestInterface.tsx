'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Flag, Save, Timer, AlertTriangle, X } from 'lucide-react';
import { Question, Answer, TestAttempt } from '@/app/types/tests';
import Button from '@/app/components/common/Button';

interface TestInterfaceProps {
  testId: string;
  questions: Question[];
  duration: number; // in minutes
  onSubmit: (attempt: Partial<TestAttempt>) => Promise<void>;
}

const TestInterface = ({ testId, questions, duration, onSubmit }: TestInterfaceProps) => {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [timeRemaining, setTimeRemaining] = useState(duration * 60);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoSaveInterval = useRef<NodeJS.Timeout | null>(null);

  // Handle fullscreen
  const enterFullScreen = useCallback(async () => {
    try {
      if (containerRef.current) {
        if (containerRef.current.requestFullscreen) {
          await containerRef.current.requestFullscreen();
        }
        setIsFullScreen(true);
      }
    } catch (error) {
      console.error('Failed to enter fullscreen:', error);
    }
  }, []);

  // Auto-save answers every 30 seconds
  const saveAnswers = useCallback(async () => {
    try {
      await fetch(`/api/tests/${testId}/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });
      setLastSaved(new Date());
    } catch (error) {
      console.error('Failed to save answers:', error);
    }
  }, [testId, answers]);

  // Setup auto-save and timer
  useEffect(() => {
    autoSaveInterval.current = setInterval(saveAnswers, 30000);
    const timerInterval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          handleSubmit();
          return 0;
        }
        // Show warning at 5, 2, and 1 minutes
        if ([300, 120, 60].includes(prev)) {
          setShowWarning(true);
          setTimeout(() => setShowWarning(false), 5000);
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (autoSaveInterval.current) {
        clearInterval(autoSaveInterval.current);
      }
      clearInterval(timerInterval);
    };
  }, []);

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
        setShowWarning(true);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Prevent right-click
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  // Handle answer selection
  const handleAnswerSelect = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        questionId,
        selectedOption: optionIndex,
        timeSpent: 0, // This should be calculated based on time spent on question
      },
    }));
  };

  // Navigate between questions
  const navigateQuestion = (direction: 'prev' | 'next') => {
    setCurrentQuestionIndex((prev) => {
      if (direction === 'prev' && prev > 0) return prev - 1;
      if (direction === 'next' && prev < questions.length - 1) return prev + 1;
      return prev;
    });
  };

  // Format time remaining
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Handle test submission
  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSubmit({
        testId,
        answers,
        startedAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
      });
      router.push(`/tests/${testId}/results`);
    } catch (error) {
      console.error('Failed to submit test:', error);
      setIsSubmitting(false);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50">
      {/* Warning Dialog */}
      <AnimatePresence>
        {showWarning && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 right-4 z-50 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded"
          >
            <div className="flex items-center">
              <AlertTriangle className="mr-2" />
              <span>Warning: Please stay in fullscreen mode and do not switch tabs.</span>
              <button onClick={() => setShowWarning(false)} className="ml-4">
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex justify-between items-center fixed top-0 left-0 right-0 z-10">
        <div className="flex items-center space-x-4">
          <Timer className="text-primary-600" />
          <span className="font-mono text-lg">
            {formatTime(timeRemaining)}
          </span>
        </div>
        <div className="flex items-center space-x-4">
          {lastSaved && (
            <span className="text-sm text-gray-500">
              Last saved: {lastSaved.toLocaleTimeString()}
            </span>
          )}
          <Button
            variant="outline"
            onClick={saveAnswers}
            className="flex items-center space-x-2"
          >
            <Save size={16} />
            <span>Save</span>
          </Button>
        </div>
      </div>

      {/* Question Content */}
      <div className="pt-16 pb-24 px-4 md:px-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="mb-4">
            <span className="text-sm text-gray-500">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <h2 className="text-lg font-medium mt-2">{currentQuestion.text}</h2>
          </div>

          {currentQuestion.image && (
            <img
              src={currentQuestion.image}
              alt="Question diagram"
              className="max-w-full mb-4 rounded-lg"
            />
          )}

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <label
                key={index}
                className={`block p-4 rounded-lg border-2 transition-colors cursor-pointer
                  ${
                    answers[currentQuestion.id]?.selectedOption === index
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  value={index}
                  checked={answers[currentQuestion.id]?.selectedOption === index}
                  onChange={() => handleAnswerSelect(currentQuestion.id, index)}
                  className="sr-only"
                />
                <div className="flex items-center">
                  <span className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center mr-3">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <Button
            variant="outline"
            onClick={() => navigateQuestion('prev')}
            disabled={currentQuestionIndex === 0}
            className="flex items-center space-x-2"
          >
            <ChevronLeft size={16} />
            <span>Previous</span>
          </Button>

          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => {
                // Mark for review logic
              }}
              className="flex items-center space-x-2"
            >
              <Flag size={16} />
              <span>Mark for Review</span>
            </Button>

            {currentQuestionIndex === questions.length - 1 ? (
              <Button
                variant="primary"
                onClick={() => setShowSubmitDialog(true)}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Test'}
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={() => navigateQuestion('next')}
                className="flex items-center space-x-2"
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Submit Confirmation Dialog */}
      <AnimatePresence>
        {showSubmitDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-lg p-6 max-w-md mx-4"
            >
              <h3 className="text-lg font-semibold mb-4">Submit Test?</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to submit your test? You cannot change your answers after submission.
              </p>
              <div className="flex justify-end space-x-4">
                <Button
                  variant="outline"
                  onClick={() => setShowSubmitDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Confirm Submit'}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TestInterface;