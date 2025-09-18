import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Header } from './components/Header';
import { DashboardStats } from './components/DashboardStats';
import { GoalCard } from './components/GoalCard';
import { AchievementBadge } from './components/AchievementBadge';
import { ActionButton } from './components/ActionButton';
import { DepositModal } from './components/DepositModal';
import { CreateGoalModal } from './components/CreateGoalModal';
import { useSavingsData } from './hooks/useSavingsData';
import { SavingsGoal } from './types';

function App() {
  const { user, goals, achievements, addDeposit, createGoal } = useSavingsData();
  const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [isCreateGoalModalOpen, setIsCreateGoalModalOpen] = useState(false);

  const handleDeposit = (goalId: string) => {
    const goal = goals.find(g => g.goalId === goalId);
    if (goal) {
      setSelectedGoal(goal);
      setIsDepositModalOpen(true);
    }
  };

  const handleDepositConfirm = (goalId: string, amount: number) => {
    addDeposit(goalId, amount);
    setIsDepositModalOpen(false);
    setSelectedGoal(null);
  };

  const activeGoals = goals.filter(goal => goal.status === 'active' && goal.currentAmount < goal.targetAmount);
  const completedGoals = goals.filter(goal => goal.currentAmount >= goal.targetAmount);

  return (
    <div className="min-h-screen bg-app-bg">
      <Header user={user} />
      
      <main className="max-w-md mx-auto px-4 py-6">
        {/* Dashboard Stats */}
        {user && (
          <DashboardStats 
            goals={goals}
            achievements={achievements}
            currentStreak={user.currentStreak}
          />
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Recent Achievements</h2>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {achievements.map((achievement) => (
                <div key={achievement.achievementId} className="flex-shrink-0">
                  <AchievementBadge achievement={achievement} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Active Goals */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Active Goals</h2>
            <ActionButton
              onClick={() => setIsCreateGoalModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              New Goal
            </ActionButton>
          </div>

          {activeGoals.length === 0 ? (
            <motion.div
              className="bg-white rounded-app-lg p-8 shadow-app-card text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-16 h-16 bg-app-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Plus className="w-8 h-8 text-app-primary" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Start Your First Goal</h3>
              <p className="text-gray-600 mb-4">
                Create a savings goal and watch your virtual jar fill up as you progress!
              </p>
              <ActionButton onClick={() => setIsCreateGoalModalOpen(true)}>
                Create Goal
              </ActionButton>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {activeGoals.map((goal) => (
                <GoalCard
                  key={goal.goalId}
                  goal={goal}
                  onDeposit={handleDeposit}
                  variant="active"
                />
              ))}
            </div>
          )}
        </div>

        {/* Completed Goals */}
        {completedGoals.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Completed Goals</h2>
            <div className="space-y-4">
              {completedGoals.map((goal) => (
                <GoalCard
                  key={goal.goalId}
                  goal={goal}
                  onDeposit={handleDeposit}
                  variant="completed"
                />
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white rounded-app-lg p-app-md shadow-app-card">
          <h3 className="text-md font-semibold text-gray-900 mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <ActionButton
              onClick={() => setIsCreateGoalModalOpen(true)}
              variant="secondary"
              className="w-full justify-center"
            >
              Create New Goal
            </ActionButton>
            {activeGoals.length > 0 && (
              <ActionButton
                onClick={() => handleDeposit(activeGoals[0].goalId)}
                className="w-full justify-center"
              >
                Quick Deposit to {activeGoals[0].name}
              </ActionButton>
            )}
          </div>
        </div>
      </main>

      {/* Modals */}
      <DepositModal
        isOpen={isDepositModalOpen}
        onClose={() => {
          setIsDepositModalOpen(false);
          setSelectedGoal(null);
        }}
        goal={selectedGoal}
        onDeposit={handleDepositConfirm}
      />

      <CreateGoalModal
        isOpen={isCreateGoalModalOpen}
        onClose={() => setIsCreateGoalModalOpen(false)}
        onCreateGoal={createGoal}
      />
    </div>
  );
}

export default App;