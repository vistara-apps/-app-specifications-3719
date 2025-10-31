import React from 'react';
import { RiskBadge } from './RiskBadge';
import { ChainBadge } from './ChainBadge';
import { Bookmark, Users } from 'lucide-react';

export function VaultCard({ vault, onClick, onSave, isMatched = false }) {
  const formatTVL = (tvl) => {
    if (tvl >= 1e9) return `$${(tvl / 1e9).toFixed(1)}B`;
    if (tvl >= 1e6) return `$${(tvl / 1e6).toFixed(1)}M`;
    if (tvl >= 1e3) return `$${(tvl / 1e3).toFixed(1)}K`;
    return `$${tvl}`;
  };

  return (
    <div 
      className={`vault-card cursor-pointer ${isMatched ? 'ring-2 ring-primary/30' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
            <span className="font-bold text-primary">{vault.protocol.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <h3 className="font-semibold text-sm">{vault.name}</h3>
            <p className="text-xs text-text-muted">{vault.protocol}</p>
          </div>
        </div>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSave();
          }}
          className="p-2 hover:bg-surface rounded-lg transition-colors"
        >
          <Bookmark size={16} className="text-text-muted hover:text-accent" />
        </button>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <RiskBadge tier={vault.riskTier} />
          <ChainBadge chain={vault.chain} />
        </div>
        
        <div className="text-right">
          <div className="text-lg font-bold text-primary">{vault.currentAPY.toFixed(2)}%</div>
          <div className="text-xs text-text-muted">APY</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div>
            <span className="text-text-muted">TVL:</span>
            <span className="ml-1 font-medium">{formatTVL(vault.tvl)}</span>
          </div>
          {vault.socialProof && (
            <div className="flex items-center space-x-1">
              <Users size={14} className="text-text-muted" />
              <span className="text-text-muted">{vault.socialProof}</span>
            </div>
          )}
        </div>
        
        {isMatched && (
          <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
            Matched
          </span>
        )}
      </div>

      {vault.auditStatus && (
        <div className="mt-3 pt-3 border-t border-gray-800">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-text-muted">Audit:</span>
            <span className="text-xs text-success">✓ {vault.auditStatus}</span>
          </div>
        </div>
      )}
    </div>
  );
}