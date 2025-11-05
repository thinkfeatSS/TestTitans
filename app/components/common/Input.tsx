import { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
}

const Input = ({ 
  label, 
  error, 
  icon,
  className = '', 
  ...props 
}: InputProps) => (
  <div className="w-full">
    {label && (
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
    )}
    <div className="relative">
      {icon && (
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
          {icon}
        </div>
      )}
      <input
        className={`
          text-gray-950 w-full rounded-lg border transition-colors
          focus:outline-none focus:ring-2 focus:ring-primary-500
          disabled:bg-gray-100 disabled:cursor-not-allowed
          ${icon ? 'pl-10' : 'pl-4'} pr-4 py-2
          ${error ? 'border-red-500' : 'border-gray-300'}
          ${className}
        `.replace(/\s+/g, ' ').trim()}
        {...props}
      />
    </div>
    {error && (
      <p className="mt-1 text-sm text-red-500" role="alert">
        {error}
      </p>
    )}
  </div>
);

export default Input;