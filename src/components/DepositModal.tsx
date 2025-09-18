import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, DollarSign } from 'lucide-react';
import { SavingsGoal } from '../types';
import { ActionButton } from './ActionButton';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  goal: SavingsGoal | null;
  onDeposit: (goalId: string, amount: number) => void;
}

export function DepositModal({ isOpen, onClose, goal, onDeposit }: DepositModalProps) {
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession } = usePaymentContext();

  const handleDeposit = async () => {
    if (!goal || !amount) return;

    const depositAmount = parseFloat(amount);
    if (depositAmount <= 0) return;

    setIsProcessing(true);
    
    try {
      // For demo purposes, we'll simulate the payment
      // In production, this would use the actual payment system
      const paymentSuccess = await simulatePayment(depositAmount);
      
      if (paymentSuccess) {
        onDeposit(goal.goalId, depositAmount);
        setAmount('');
        onClose();
      }
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const simulatePayment = async (amount: number): Promise<boolean> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    return true; // Always succeed for demo
  };

  const quickAmounts = [10, 25, 50, 100];

  return (
    <AnimatePresence>
      {isOpen && goal && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-app-lg p-6 w-full max-w-md"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Add Funds</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Goal Info */}
            <div className="mb-6 p-4 bg-gray-50 rounded-app-md">
              <h3 className="font-medium text-gray-900">{goal.name}</h3>
              <p className="text-sm text-gray-600">
                ${goal.currentAmount.toLocaleString()} of ${goal.targetAmount.toLocaleString()}
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-app-accent rounded-full h-2"
                  style={{ width: `${(goal.currentAmount / goal.targetAmount) * 100}%` }}
                />
              </div>
            </div>

            {/* Amount Input */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Deposit Amount
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-app-md focus:ring-2 focus:ring-app-primary focus:border-transparent"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            {/* Quick Amount Buttons */}
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-2">Quick amounts:</p>
              <div className="grid grid-cols-4 gap-2">
                {quickAmounts.map((quickAmount) => (
                  <button
                    key={quickAmount}
                    onClick={() => setAmount(quickAmount.toString())}
                    className="py-2 px-3 text-sm border border-gray-300 rounded-app-sm hover:bg-gray-50 transition-colors"
                  >
                    ${quickAmount}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <ActionButton
                variant="secondary"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </ActionButton>
              <ActionButton
                onClick={handleDeposit}
                disabled={!amount || parseFloat(amount) <= 0 || isProcessing}
                className="flex-1"
              >
                {isProcessing ? 'Processing...' : `Deposit $${amount || '0'}`}
              </ActionButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}