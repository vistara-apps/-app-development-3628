export interface User {
  userId: string;
  walletAddress: string;
  savingsGoals: string[];
  achievements: string[];
  currentStreak: number;
  lastDepositDate?: string;
}

export interface SavingsGoal {
  goalId: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  visualStyle: 'classic' | 'modern' | 'colorful';
  creationDate: string;
  status: 'active' | 'completed' | 'paused';
  category?: string;
  description?: string;
}

export interface Transaction {
  transactionId: string;
  userId: string;
  amount: number;
  timestamp: string;
  type: 'deposit' | 'auto-deposit' | 'round-up' | 'withdrawal';
  relatedGoalId?: string;
  hash?: string;
}

export interface Achievement {
  achievementId: string;
  userId: string;
  name: string;
  dateEarned: string;
  type: 'streak' | 'milestone' | 'goal-completion' | 'consistency';
  description: string;
  icon: string;
}

export interface AutoDepositRule {
  ruleId: string;
  userId: string;
  type: 'round-up' | 'percentage' | 'fixed-amount';
  amount?: number;
  percentage?: number;
  targetGoalId: string;
  isActive: boolean;
}