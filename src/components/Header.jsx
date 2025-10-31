import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Search, TrendingUp, User, Home } from 'lucide-react';

export function Header({ activeTab, onTabChange }) {
  return (
    <div className="sticky top-0 bg-bg/95 backdrop-blur-sm border-b border-gray-800 z-50">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">YG</span>
            </div>
            <div>
              <h1 className="text-lg font-bold">YieldGuard</h1>
              <p className="text-xs text-text-muted">Sleep easy while earning</p>
            </div>
          </div>
          <div className="scale-75">
            <ConnectButton />
          </div>
        </div>
        
        <nav className="flex space-x-1 bg-surface rounded-lg p-1">
          <button
            onClick={() => onTabChange('browse')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'browse' 
                ? 'bg-primary text-white' 
                : 'text-text-muted hover:text-text'
            }`}
          >
            <Home size={16} />
            <span>Browse</span>
          </button>
          <button
            onClick={() => onTabChange('quiz')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'quiz' 
                ? 'bg-primary text-white' 
                : 'text-text-muted hover:text-text'
            }`}
          >
            <Search size={16} />
            <span>Match</span>
          </button>
          <button
            onClick={() => onTabChange('my-vaults')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'my-vaults' 
                ? 'bg-primary text-white' 
                : 'text-text-muted hover:text-text'
            }`}
          >
            <TrendingUp size={16} />
            <span>My Vaults</span>
          </button>
        </nav>
      </div>
    </div>
  );
}