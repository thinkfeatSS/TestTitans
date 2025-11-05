'use client';

import { motion } from 'framer-motion';
import { Question } from '@/app/types/tests';

interface QuestionCardProps {
  question: Question;
  selectedAnswer?: number;
  onAnswer: (optionIndex: number) => void;
  showCorrect?: boolean;
  isReview?: boolean;
}

const QuestionCard = ({
  question,
  selectedAnswer,
  onAnswer,
  showCorrect = false,
  isReview = false
}: QuestionCardProps) => {
  const getOptionClass = (index: number) => {
    let baseClass = `
      relative flex items-center gap-3 p-4 rounded-lg border-2 
      transition-all duration-200 cursor-pointer
    `;

    if (isReview) {
      if (index === question.correctOption) {
        baseClass += ' border-green-500 bg-green-50';
      } else if (index === selectedAnswer && index !== question.correctOption) {
        baseClass += ' border-red-500 bg-red-50';
      } else {
        baseClass += ' border-gray-200';
      }
    } else {
      if (index === selectedAnswer) {
        baseClass += ' border-primary-500 bg-primary-50';
      } else {
        baseClass += ' border-gray-200 hover:border-primary-300 hover:bg-gray-50';
      }
    }

    return baseClass.trim();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-xl shadow-sm p-6"
    >
      <h3 className="text-xl font-semibold text-gray-900 mb-6">
        {question.text}
      </h3>

      <div className="space-y-3">
        {question.options.map((option, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={getOptionClass(index)}
            onClick={() => !isReview && onAnswer(index)}
            role="radio"
            aria-checked={selectedAnswer === index}
            tabIndex={0}
          >
            {/* Option marker */}
            <div className={`
              w-6 h-6 rounded-full border-2 flex items-center justify-center
              ${index === selectedAnswer 
                ? 'border-primary-500 bg-primary-500 text-white' 
                : 'border-gray-300'
              }
            `}>
              {String.fromCharCode(65 + index)}
            </div>

            {/* Option text */}
            <span className="text-gray-700">{option}</span>

            {/* Correct/Incorrect indicators for review mode */}
            {isReview && index === selectedAnswer && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`
                  absolute right-4
                  ${index === question.correctOption ? 'text-green-500' : 'text-red-500'}
                `}
              >
                {index === question.correctOption ? '✓' : '✗'}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Explanation in review mode */}
      {isReview && question.explanation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 p-4 bg-blue-50 rounded-lg"
        >
          <h4 className="font-semibold text-blue-900 mb-2">Explanation</h4>
          <p className="text-blue-800">{question.explanation}</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default QuestionCard;