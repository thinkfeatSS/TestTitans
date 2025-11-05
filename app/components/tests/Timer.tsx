'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

interface TimerProps {
  duration: number; // in minutes
  onTimeUp: () => void;
}

const Timer = ({ duration, onTimeUp }: TimerProps) => {
  const [timeLeft, setTimeLeft] = useState(duration * 60); // convert to seconds

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  // Format time as mm:ss
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  // Calculate progress percentage for the background
  const progress = (timeLeft / (duration * 60)) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white shadow-sm"
    >
      <Clock size={20} className="text-primary-600" />
      <div className="flex flex-col">
        <span className="text-sm text-gray-600">Time Left</span>
        <span className="font-mono text-lg font-bold text-gray-900">
          {formattedTime}
        </span>
      </div>
      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-primary-100 w-full rounded-b-lg overflow-hidden">
        <div 
          className="h-full bg-primary-600 transition-all duration-1000"
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
};

export default Timer;