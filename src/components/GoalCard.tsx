import React from 'react';
import { motion } from 'framer-motion';
import { Target, DollarSign, Calendar } from 'lucide-react';
import { SavingsGoal } from '../types';
import { JarVisualizer } from './JarVisualizer';

interface GoalCardProps {
  goal: SavingsGoal;
  onDeposit: (goalId: string) => void;
  variant?: 'active' | 'completed';
}

export function GoalCard({ goal, onDeposit, variant = 'active' }: GoalCardProps) {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const remaining = goal.targetAmount - goal.currentAmount;
  const isCompleted = variant === 'completed' || progress >= 100;

  return (
    <motion.div
      className="bg-app-surface rounded-app-lg p-app-md shadow-app-card border border-gray-100"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between mb-app-sm">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{goal.name}</h3>
          {goal.description && (
            <p className="text-sm text-gray-600 mb-2">{goal.description}</p>
          )}
          {goal.category && (
            <span className="inline-block px-2 py-1 text-xs bg-app-primary/10 text-app-primary rounded-app-sm">
              {goal.category}
            </span>
          )}
        </div>
        <JarVisualizer goal={goal} size="md" onClick={() => !isCompleted && onDeposit(goal.goalId)} />
      </div>

      {/* Progress Bar */}
      <div className="mb-app-sm">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Progress</span>
          <span>{progress.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-app-accent rounded-full h-2"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Goal Stats */}
      <div className="grid grid-cols-3 gap-app-sm text-center">
        <div className="flex flex-col items-center">
          <DollarSign className="w-4 h-4 text-green-500 mb-1" />
          <span className="text-xs text-gray-500">Current</span>
          <span className="text-sm font-medium">${goal.currentAmount.toLocaleString()}</span>
        </div>
        <div className="flex flex-col items-center">
          <Target className="w-4 h-4 text-app-primary mb-1" />
          <span className="text-xs text-gray-500">Target</span>
          <span className="text-sm font-medium">${goal.targetAmount.toLocaleString()}</span>
        </div>
        <div className="flex flex-col items-center">
          <Calendar className="w-4 h-4 text-orange-500 mb-1" />
          <span className="text-xs text-gray-500">Remaining</span>
          <span className="text-sm font-medium">${remaining.toLocaleString()}</span>
        </div>
      </div>

      {/* Action Button */}
      {!isCompleted && (
        <motion.button
          className="w-full mt-app-md bg-app-primary text-white py-2 px-4 rounded-app-md font-medium"
          onClick={() => onDeposit(goal.goalId)}
          whileHover={{ backgroundColor: 'hsl(240 75% 45%)' }}
          whileTap={{ scale: 0.98 }}
        >
          Add Funds
        </motion.button>
      )}

      {isCompleted && (
        <div className="w-full mt-app-md bg-green-500 text-white py-2 px-4 rounded-app-md font-medium text-center">
          🎉 Goal Completed!
        </div>
      )}
    </motion.div>
  );
}