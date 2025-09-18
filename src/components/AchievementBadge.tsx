import React from 'react';
import { motion } from 'framer-motion';
import { Achievement } from '../types';

interface AchievementBadgeProps {
  achievement: Achievement;
  size?: 'sm' | 'md';
}

export function AchievementBadge({ achievement, size = 'md' }: AchievementBadgeProps) {
  const sizeClasses = {
    sm: 'w-12 h-12 text-lg',
    md: 'w-16 h-16 text-2xl'
  };

  const getBadgeColor = (type: Achievement['type']) => {
    switch (type) {
      case 'streak': return 'from-orange-400 to-red-500';
      case 'milestone': return 'from-blue-400 to-purple-500';
      case 'goal-completion': return 'from-green-400 to-emerald-500';
      case 'consistency': return 'from-yellow-400 to-orange-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <motion.div
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${getBadgeColor(achievement.type)} flex items-center justify-center shadow-lg border-2 border-white`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      title={achievement.description}
    >
      <span className="filter drop-shadow-sm">{achievement.icon}</span>
    </motion.div>
  );
}