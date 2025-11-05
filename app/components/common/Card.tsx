'use client';

import { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<"div"> {
  title?: string;
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'hover' | 'outlined';
  header?: ReactNode;
  footer?: ReactNode;
}

const cardVariants = {
  default: 'bg-white shadow-sm',
  hover: 'bg-white shadow-sm hover:shadow-md transition-shadow duration-200',
  outlined: 'bg-white border border-gray-200'
} as const;

const Card = ({ 
  title,
  children,
  className = '',
  variant = 'default',
  header,
  footer,
  ...props
}: CardProps) => (
  <motion.div
    className={`
      rounded-xl overflow-hidden
      ${cardVariants[variant]}
      ${className}
    `.replace(/\s+/g, ' ').trim()}
    {...props}
  >
    {header && <div className="px-6 py-4">{header}</div>}
    {title && (
      <div className="px-6 py-4 border-b">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
    )}
    <div className="px-6 py-4">{children}</div>
    {footer && (
      <div className="px-6 py-4 bg-gray-50 border-t">{footer}</div>
    )}
  </motion.div>
);

export default Card;