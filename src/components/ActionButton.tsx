import React from 'react';
import { motion } from 'framer-motion';

interface ActionButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  className?: string;
}

export function ActionButton({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false,
  className = '' 
}: ActionButtonProps) {
  const baseClasses = "px-6 py-3 rounded-app-md font-medium transition-colors duration-150";
  const variantClasses = {
    primary: "bg-app-primary text-white hover:bg-blue-600 disabled:bg-gray-300",
    secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200 disabled:bg-gray-100"
  };

  return (
    <motion.button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
    >
      {children}
    </motion.button>
  );
}