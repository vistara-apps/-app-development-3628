import React from 'react';
import { TrendingUp, Target, Award, DollarSign } from 'lucide-react';
import { SavingsGoal, Achievement } from '../types';
import { ProgressCircle } from './ProgressCircle';

interface DashboardStatsProps {
  goals: SavingsGoal[];
  achievements: Achievement[];
  currentStreak: number;
}

export function DashboardStats({ goals, achievements, currentStreak }: DashboardStatsProps) {
  const totalSaved = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;
  const completedGoals = goals.filter(goal => goal.currentAmount >= goal.targetAmount).length;

  const stats = [
    {
      icon: DollarSign,
      label: 'Total Saved',
      value: `$${totalSaved.toLocaleString()}`,
      color: 'text-green-500',
      bgColor: 'bg-green-50'
    },
    {
      icon: Target,
      label: 'Goals Completed',
      value: `${completedGoals}/${goals.length}`,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      icon: TrendingUp,
      label: 'Current Streak',
      value: `${currentStreak} days`,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50'
    },
    {
      icon: Award,
      label: 'Achievements',
      value: achievements.length.toString(),
      color: 'text-purple-500',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="bg-white rounded-app-lg p-app-md shadow-app-card mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Your Progress</h2>
        <ProgressCircle 
          percentage={overallProgress} 
          size={48} 
          strokeWidth={4}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className={`w-10 h-10 ${stat.bgColor} rounded-app-md flex items-center justify-center`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-xs text-gray-600">{stat.label}</p>
              <p className="text-sm font-semibold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}