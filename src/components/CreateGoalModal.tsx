import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Target, DollarSign } from 'lucide-react';
import { SavingsGoal } from '../types';
import { ActionButton } from './ActionButton';

interface CreateGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateGoal: (goal: Omit<SavingsGoal, 'goalId' | 'userId' | 'creationDate'>) => void;
}

export function CreateGoalModal({ isOpen, onClose, onCreateGoal }: CreateGoalModalProps) {
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [visualStyle, setVisualStyle] = useState<SavingsGoal['visualStyle']>('classic');

  const handleSubmit = () => {
    if (!name || !targetAmount) return;

    onCreateGoal({
      name,
      targetAmount: parseFloat(targetAmount),
      currentAmount: 0,
      visualStyle,
      status: 'active',
      description: description || undefined,
      category: category || undefined,
    });

    // Reset form
    setName('');
    setTargetAmount('');
    setDescription('');
    setCategory('');
    setVisualStyle('classic');
    onClose();
  };

  const categories = ['Tech', 'Travel', 'Security', 'Education', 'Health', 'Entertainment', 'Other'];
  const styles: { value: SavingsGoal['visualStyle']; label: string; preview: string }[] = [
    { value: 'classic', label: 'Classic', preview: 'from-blue-200 to-blue-400' },
    { value: 'modern', label: 'Modern', preview: 'from-purple-200 to-purple-400' },
    { value: 'colorful', label: 'Colorful', preview: 'from-pink-200 to-orange-400' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-app-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Create New Goal</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Form */}
            <div className="space-y-4">
              {/* Goal Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Goal Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-app-md focus:ring-2 focus:ring-app-primary focus:border-transparent"
                  placeholder="e.g., New Laptop"
                />
              </div>

              {/* Target Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Amount *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="number"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-app-md focus:ring-2 focus:ring-app-primary focus:border-transparent"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-app-md focus:ring-2 focus:ring-app-primary focus:border-transparent"
                  placeholder="What are you saving for?"
                  rows={3}
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-app-md focus:ring-2 focus:ring-app-primary focus:border-transparent"
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Visual Style */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jar Style
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {styles.map((style) => (
                    <button
                      key={style.value}
                      onClick={() => setVisualStyle(style.value)}
                      className={`p-3 border rounded-app-md text-sm ${
                        visualStyle === style.value
                          ? 'border-app-primary bg-app-primary/10'
                          : 'border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className={`w-full h-8 bg-gradient-to-t ${style.preview} rounded mb-1`} />
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <ActionButton
                variant="secondary"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </ActionButton>
              <ActionButton
                onClick={handleSubmit}
                disabled={!name || !targetAmount || parseFloat(targetAmount) <= 0}
                className="flex-1"
              >
                Create Goal
              </ActionButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}