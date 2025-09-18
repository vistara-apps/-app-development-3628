import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Sparkles, Target } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  user: User | null;
}

export function Header({ user }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-app-primary to-app-accent rounded-app-sm flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Jarvis</h1>
            <p className="text-xs text-gray-600">Savings Goals</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <div className="flex items-center gap-2 text-sm">
              <Target className="w-4 h-4 text-orange-500" />
              <span className="font-medium">{user.currentStreak}</span>
              <span className="text-gray-600">day streak</span>
            </div>
          )}
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}