import { useState, useEffect } from 'react';
import { SavingsGoal, Achievement, Transaction, User } from '../types';

export function useSavingsData() {
  const [user, setUser] = useState<User | null>(null);
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Initialize with demo data
  useEffect(() => {
    const demoUser: User = {
      userId: 'demo-user-1',
      walletAddress: '0x123...abc',
      savingsGoals: ['goal-1', 'goal-2', 'goal-3'],
      achievements: ['achievement-1'],
      currentStreak: 5,
      lastDepositDate: new Date().toISOString(),
    };

    const demoGoals: SavingsGoal[] = [
      {
        goalId: 'goal-1',
        userId: 'demo-user-1',
        name: 'New Laptop',
        targetAmount: 1500,
        currentAmount: 850,
        visualStyle: 'modern',
        creationDate: '2024-01-15',
        status: 'active',
        category: 'Tech',
        description: 'MacBook Pro for development work'
      },
      {
        goalId: 'goal-2',
        userId: 'demo-user-1',
        name: 'Vacation Fund',
        targetAmount: 3000,
        currentAmount: 1200,
        visualStyle: 'colorful',
        creationDate: '2024-01-10',
        status: 'active',
        category: 'Travel',
        description: 'Trip to Japan next summer'
      },
      {
        goalId: 'goal-3',
        userId: 'demo-user-1',
        name: 'Emergency Fund',
        targetAmount: 5000,
        currentAmount: 2750,
        visualStyle: 'classic',
        creationDate: '2024-01-01',
        status: 'active',
        category: 'Security',
        description: '6 months of expenses'
      }
    ];

    const demoAchievements: Achievement[] = [
      {
        achievementId: 'achievement-1',
        userId: 'demo-user-1',
        name: '5-Day Streak',
        dateEarned: new Date().toISOString(),
        type: 'streak',
        description: 'Made deposits for 5 consecutive days',
        icon: '🔥'
      }
    ];

    setUser(demoUser);
    setGoals(demoGoals);
    setAchievements(demoAchievements);
  }, []);

  const addDeposit = (goalId: string, amount: number) => {
    const newTransaction: Transaction = {
      transactionId: `tx-${Date.now()}`,
      userId: user?.userId || '',
      amount,
      timestamp: new Date().toISOString(),
      type: 'deposit',
      relatedGoalId: goalId,
    };

    setTransactions(prev => [...prev, newTransaction]);
    
    setGoals(prev => prev.map(goal => 
      goal.goalId === goalId 
        ? { ...goal, currentAmount: Math.min(goal.currentAmount + amount, goal.targetAmount) }
        : goal
    ));

    // Update streak
    if (user) {
      const today = new Date().toDateString();
      const lastDepositDay = user.lastDepositDate ? new Date(user.lastDepositDate).toDateString() : '';
      
      if (today !== lastDepositDay) {
        setUser(prev => prev ? {
          ...prev,
          currentStreak: prev.currentStreak + 1,
          lastDepositDate: new Date().toISOString()
        } : null);
      }
    }
  };

  const createGoal = (goal: Omit<SavingsGoal, 'goalId' | 'userId' | 'creationDate'>) => {
    const newGoal: SavingsGoal = {
      ...goal,
      goalId: `goal-${Date.now()}`,
      userId: user?.userId || '',
      creationDate: new Date().toISOString(),
    };

    setGoals(prev => [...prev, newGoal]);
    
    if (user) {
      setUser(prev => prev ? {
        ...prev,
        savingsGoals: [...prev.savingsGoals, newGoal.goalId]
      } : null);
    }
  };

  return {
    user,
    goals,
    achievements,
    transactions,
    addDeposit,
    createGoal,
  };
}