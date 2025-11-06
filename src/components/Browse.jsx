import React, { useState } from 'react';
import { VaultCard } from './VaultCard';
import { RiskBadge } from './RiskBadge';
import { Filter, ChevronDown, Sparkles, Target } from 'lucide-react';
import { mockVaults } from '../data/mockData';

export function Browse({ userProfile, onVaultSelect, onSaveVault }) {
  const [selectedChain, setSelectedChain] = useState('all');
  const [selectedRisk, setSelectedRisk] = useState('all');
  const [sortBy, setSortBy] = useState('apy');

  const filteredVaults = mockVaults
    .filter(vault => {
      if (selectedChain !== 'all' && vault.chain !== selectedChain) return false;
      if (selectedRisk !== 'all' && vault.riskTier !== selectedRisk) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'apy':
          return b.currentAPY - a.currentAPY;
        case 'tvl':
          return b.tvl - a.tvl;
        case 'risk':
          const riskOrder = { safe: 0, caution: 1, high: 2 };
          return riskOrder[a.riskTier] - riskOrder[b.riskTier];
        default:
          return 0;
      }
    });

  const getMatchedVaults = () => {
    if (!userProfile.quizCompleted) return [];
    
    return mockVaults
      .filter(vault => {
        // Filter by risk profile
        if (userProfile.riskProfile === 'conservative' && vault.riskTier !== 'safe') return false;
        if (userProfile.riskProfile === 'moderate' && vault.riskTier === 'high') return false;
        
        // Filter by preferred chains
        if (userProfile.preferredChains.length > 0 && !userProfile.preferredChains.includes(vault.chain)) return false;
        
        return true;
      })
      .sort((a, b) => b.currentAPY - a.currentAPY)
      .slice(0, 3);
  };

  const matchedVaults = getMatchedVaults();

  return (
    <div className="p-4 space-y-6">
      {userProfile.quizCompleted && matchedVaults.length > 0 && (
        <div className="space-y-4">
          <div className="cyber-panel border-accent/40 shadow-glow-pink">
            <div className="flex items-center space-x-3 mb-4">
              <Target className="text-accent animate-pulse-glow" size={24} />
              <div>
                <h2 className="text-lg font-bold bg-gradient-to-r from-accent to-neon-purple bg-clip-text text-transparent text-glow-strong uppercase tracking-wider">
                  Your Matches
                </h2>
                <RiskBadge tier={userProfile.riskProfile} />
              </div>
            </div>
            
            <div className="space-y-3">
              {matchedVaults.map(vault => (
                <VaultCard
                  key={vault.id}
                  vault={vault}
                  onClick={() => onVaultSelect(vault)}
                  onSave={() => onSaveVault(vault)}
                  isMatched={true}
                />
              ))}
            </div>
          </div>
          
          <div className="neon-divider"></div>
          
          <div className="flex items-center space-x-2">
            <Sparkles className="text-primary text-glow" size={20} />
            <h3 className="text-lg font-bold text-primary text-glow uppercase tracking-wider">
              All Vaults
            </h3>
          </div>
        </div>
      )}

      {!userProfile.quizCompleted && (
        <div className="cyber-panel border-primary/40 shadow-glow relative overflow-hidden group">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-neon-purple/5 to-accent/10 opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-neon-purple rounded-lg flex items-center justify-center shadow-glow-pink animate-float">
                <Target className="text-bg" size={24} strokeWidth={3} />
              </div>
              <div>
                <h3 className="font-bold text-lg bg-gradient-to-r from-accent to-neon-purple bg-clip-text text-transparent text-glow-strong uppercase tracking-wider">
                  Get Personalized Matches
                </h3>
                <p className="text-sm text-text-muted" style={{ fontFamily: 'Courier New, monospace' }}>
                  &gt; 30-second_quiz.exe
                </p>
              </div>
            </div>
            <button 
              className="btn-primary w-full" 
              onClick={() => window.location.hash = 'quiz'}
            >
              Initialize Match Protocol →
            </button>
          </div>
        </div>
      )}

      <div className="flex space-x-2 overflow-x-auto pb-2">
        <select
          value={selectedChain}
          onChange={(e) => setSelectedChain(e.target.value)}
          className="bg-surface/80 border-2 border-primary/30 rounded-lg px-3 py-2 text-sm min-w-0 text-primary font-bold uppercase tracking-wider focus:border-primary focus:shadow-glow transition-all duration-300 cursor-pointer"
          style={{ fontFamily: 'Courier New, monospace' }}
        >
          <option value="all">All Chains</option>
          <option value="base">Base</option>
          <option value="arbitrum">Arbitrum</option>
          <option value="polygon">Polygon</option>
        </select>

        <select
          value={selectedRisk}
          onChange={(e) => setSelectedRisk(e.target.value)}
          className="bg-surface/80 border-2 border-primary/30 rounded-lg px-3 py-2 text-sm min-w-0 text-primary font-bold uppercase tracking-wider focus:border-primary focus:shadow-glow transition-all duration-300 cursor-pointer"
          style={{ fontFamily: 'Courier New, monospace' }}
        >
          <option value="all">All Risk</option>
          <option value="safe">🟢 Safe</option>
          <option value="caution">🟡 Caution</option>
          <option value="high">🔴 High Risk</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-surface/80 border-2 border-primary/30 rounded-lg px-3 py-2 text-sm min-w-0 text-primary font-bold uppercase tracking-wider focus:border-primary focus:shadow-glow transition-all duration-300 cursor-pointer"
          style={{ fontFamily: 'Courier New, monospace' }}
        >
          <option value="apy">APY High→Low</option>
          <option value="tvl">TVL High→Low</option>
          <option value="risk">Risk Low→High</option>
        </select>
      </div>

      <div className="space-y-3">
        {filteredVaults.map(vault => (
          <VaultCard
            key={vault.id}
            vault={vault}
            onClick={() => onVaultSelect(vault)}
            onSave={() => onSaveVault(vault)}
          />
        ))}
      </div>
    </div>
  );
}
