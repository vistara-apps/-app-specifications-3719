import React, { useState } from 'react';
import { VaultCard } from './VaultCard';
import { RiskBadge } from './RiskBadge';
import { Filter, ChevronDown } from 'lucide-react';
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
          <div className="flex items-center space-x-2">
            <span className="text-lg font-semibold">🎯 Your Matches</span>
            <RiskBadge tier={userProfile.riskProfile} />
          </div>
          
          {matchedVaults.map(vault => (
            <VaultCard
              key={vault.id}
              vault={vault}
              onClick={() => onVaultSelect(vault)}
              onSave={() => onSaveVault(vault)}
              isMatched={true}
            />
          ))}
          
          <div className="border-t border-gray-800 pt-4">
            <h3 className="text-lg font-semibold mb-4">All Vaults</h3>
          </div>
        </div>
      )}

      {!userProfile.quizCompleted && (
        <div className="bg-surface p-4 rounded-lg border border-primary/20">
          <div className="flex items-center space-x-3 mb-3">
            <span className="text-2xl">🎯</span>
            <div>
              <h3 className="font-semibold">Get Personalized Matches</h3>
              <p className="text-sm text-text-muted">Take our 30-second quiz to unlock vault recommendations</p>
            </div>
          </div>
          <button className="btn-primary w-full" onClick={() => window.location.hash = 'quiz'}>
            Take Quiz →
          </button>
        </div>
      )}

      <div className="flex space-x-2 overflow-x-auto pb-2">
        <select
          value={selectedChain}
          onChange={(e) => setSelectedChain(e.target.value)}
          className="bg-surface border border-gray-700 rounded-lg px-3 py-2 text-sm min-w-0"
        >
          <option value="all">All Chains</option>
          <option value="base">Base</option>
          <option value="arbitrum">Arbitrum</option>
          <option value="polygon">Polygon</option>
        </select>

        <select
          value={selectedRisk}
          onChange={(e) => setSelectedRisk(e.target.value)}
          className="bg-surface border border-gray-700 rounded-lg px-3 py-2 text-sm min-w-0"
        >
          <option value="all">All Risk</option>
          <option value="safe">🟢 Safe</option>
          <option value="caution">🟡 Caution</option>
          <option value="high">🔴 High Risk</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-surface border border-gray-700 rounded-lg px-3 py-2 text-sm min-w-0"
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