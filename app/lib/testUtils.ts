// Utility functions for test management

/**
 * Format time from seconds to MM:SS format
 */
export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Calculate percentage score
 */
export const calculatePercentage = (correct: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
};

/**
 * Calculate test duration in minutes from seconds
 */
export const getDurationInMinutes = (seconds: number): number => {
  return Math.ceil(seconds / 60);
};

/**
 * Check if test is passing based on score and passing threshold
 */
export const isPassing = (score: number, passingScore: number = 60): boolean => {
  return score >= passingScore;
};

/**
 * Format date to readable string
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

/**
 * Get difficulty badge color
 */
export const getDifficultyColor = (difficulty: string): string => {
  const colors: Record<string, string> = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800'
  };
  return colors[difficulty.toLowerCase()] || colors.medium;
};

/**
 * Generate unique attempt ID
 */
export const generateAttemptId = (): string => {
  return `attempt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Validate answers object
 */
export const validateAnswers = (answers: Record<string, number>, totalQuestions: number): boolean => {
  return Object.keys(answers).length > 0 && Object.keys(answers).length <= totalQuestions;
};

/**
 * Calculate time spent on test
 */
export const calculateTimeSpent = (startTime: string, endTime: string): number => {
  return Math.floor((new Date(endTime).getTime() - new Date(startTime).getTime()) / 1000);
};