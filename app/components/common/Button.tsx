'use client';

import Link from 'next/link';
import { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
  children: ReactNode;
  className?: string;
  linkTo?: string;
  loading?: boolean;
}

const buttonVariants = {
  primary: 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 shadow-md hover:shadow-lg',
  outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50',
  ghost: 'text-primary-600 hover:bg-primary-50',
  danger: 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 shadow-md hover:shadow-lg'
} as const;

const buttonClasses = `
  inline-flex items-center justify-center 
  px-6 py-3 rounded-xl font-medium 
  transition-all duration-200 
  text-sm md:text-base
`;

const Button = ({ 
  variant = 'primary', 
  children, 
  className = '',
  linkTo,
  loading = false,
  ...props 
}: ButtonProps) => {
  const finalClassName = `${buttonClasses} ${buttonVariants[variant]} ${className}`.replace(/\s+/g, ' ').trim();

  if (linkTo) {
    return (
      <Link href={linkTo}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={finalClassName}
        >
          {children}
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: loading ? 1 : 1.02 }}
      whileTap={{ scale: loading ? 1 : 0.98 }}
      className={`${finalClassName} ${loading ? 'cursor-not-allowed opacity-70' : ''}`}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          {children}
        </div>
      ) : (
        children
      )}
    </motion.button>
  );
};

export default Button;