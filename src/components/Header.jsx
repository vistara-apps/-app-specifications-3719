import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Search, TrendingUp, User, Home, Zap } from 'lucide-react';

export function Header({ activeTab, onTabChange }) {
  return (
    <div className="sticky top-0 bg-surface/95 backdrop-blur-sm border-b-2 border-primary/30 z-50 shadow-glow">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3 float-animation">
            <div className="w-10 h-10 bg-gradient-to-br from-primary via-neon-purple to-accent rounded-lg flex items-center justify-center relative overflow-hidden shadow-glow">
              <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
              <Zap className="text-bg relative z-10" size={20} strokeWidth={3} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-glow-strong bg-gradient-to-r from-primary via-neon-purple to-accent bg-clip-text text-transparent">
                YIELDGUARD
              </h1>
              <p className="text-xs text-text-muted text-glow" style={{ fontFamily: 'Courier New, monospace' }}>
                &gt; SLEEP_EASY.exe
              </p>
            </div>
          </div>
          <div className="scale-75">
            <ConnectButton />
          </div>
        </div>
        
        <nav className="flex space-x-1 bg-bg/50 rounded-lg p-1 border border-primary/20 shadow-card">
          <button
            onClick={() => onTabChange('browse')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-xs font-bold transition-all duration-300 uppercase tracking-wider ${
              activeTab === 'browse' 
                ? 'bg-gradient-to-r from-primary to-neon-blue text-bg shadow-glow border border-primary/50' 
                : 'text-text-muted hover:text-primary hover:bg-primary/10 border border-transparent'
            }`}
          >
            <Home size={14} className={activeTab === 'browse' ? '' : 'text-glow'} />
            <span>Browse</span>
          </button>
          <button
            onClick={() => onTabChange('quiz')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-xs font-bold transition-all duration-300 uppercase tracking-wider ${
              activeTab === 'quiz' 
                ? 'bg-gradient-to-r from-neon-purple to-accent text-bg shadow-glow-pink border border-accent/50' 
                : 'text-text-muted hover:text-accent hover:bg-accent/10 border border-transparent'
            }`}
          >
            <Search size={14} className={activeTab === 'quiz' ? '' : 'text-glow'} />
            <span>Match</span>
          </button>
          <button
            onClick={() => onTabChange('my-vaults')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-xs font-bold transition-all duration-300 uppercase tracking-wider ${
              activeTab === 'my-vaults' 
                ? 'bg-gradient-to-r from-success to-primary text-bg shadow-glow border border-success/50' 
                : 'text-text-muted hover:text-success hover:bg-success/10 border border-transparent'
            }`}
          >
            <TrendingUp size={14} className={activeTab === 'my-vaults' ? '' : 'text-glow'} />
            <span>Vaults</span>
          </button>
        </nav>
      </div>
      
      {/* Decorative bottom glow line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
    </div>
  );
}
