import { motion } from 'framer-motion';

const QuestionCardSkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-xl shadow-sm p-6"
    >
      {/* Question text skeleton */}
      <div className="h-6 w-3/4 bg-gray-200 rounded-lg mb-6 animate-pulse" />

      {/* Options skeleton */}
      <div className="space-y-3">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-4 rounded-lg border-2 border-gray-200"
          >
            {/* Option marker skeleton */}
            <div className="w-6 h-6 rounded-full bg-gray-200 animate-pulse" />

            {/* Option text skeleton */}
            <div className="h-4 flex-1 bg-gray-200 rounded animate-pulse" />
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default QuestionCardSkeleton;