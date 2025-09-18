import React from 'react';
import { motion } from 'framer-motion';
import { SavingsGoal } from '../types';

interface JarVisualizerProps {
  goal: SavingsGoal;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export function JarVisualizer({ goal, size = 'md', onClick }: JarVisualizerProps) {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const isCompleted = progress >= 100;
  
  const sizeClasses = {
    sm: 'w-16 h-20',
    md: 'w-24 h-32',
    lg: 'w-32 h-40'
  };

  const jarColors = {
    classic: 'from-blue-200 to-blue-400',
    modern: 'from-purple-200 to-purple-400',
    colorful: 'from-pink-200 to-orange-400'
  };

  return (
    <motion.div
      className={`relative ${sizeClasses[size]} cursor-pointer`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Jar Container */}
      <div className="absolute inset-0 rounded-app-md border-2 border-gray-300 bg-white/20 backdrop-blur-sm overflow-hidden">
        {/* Progress Fill */}
        <motion.div
          className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${jarColors[goal.visualStyle]} opacity-70`}
          initial={{ height: 0 }}
          animate={{ height: `${progress}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        
        {/* Sparkle Effect for Completed Goals */}
        {isCompleted && (
          <motion.div
            className="absolute inset-0 bg-yellow-200/30"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </div>

      {/* Jar Lid */}
      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-3/4 h-2 bg-gray-600 rounded-full border border-gray-700" />

      {/* Progress Text */}
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 whitespace-nowrap">
        ${goal.currentAmount.toLocaleString()}
      </div>

      {/* Completion Badge */}
      {isCompleted && (
        <motion.div
          className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5, type: "spring" }}
        >
          ✓
        </motion.div>
      )}
    </motion.div>
  );
}