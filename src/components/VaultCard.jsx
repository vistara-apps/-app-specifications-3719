import React from 'react';
import { RiskBadge } from './RiskBadge';
import { ChainBadge } from './ChainBadge';
import { Bookmark, Users, Zap, TrendingUp } from 'lucide-react';

export function VaultCard({ vault, onClick, onSave, isMatched = false }) {
  const formatTVL = (tvl) => {
    if (tvl >= 1e9) return `$${(tvl / 1e9).toFixed(1)}B`;
    if (tvl >= 1e6) return `$${(tvl / 1e6).toFixed(1)}M`;
    if (tvl >= 1e3) return `$${(tvl / 1e3).toFixed(1)}K`;
    return `$${tvl}`;
  };

  return (
    <div 
      className={`vault-card cursor-pointer group ${isMatched ? 'ring-2 ring-primary/50 shadow-glow' : ''}`}
      onClick={onClick}
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden opacity-30">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary/30 to-transparent transform rotate-45 translate-x-8 -translate-y-8"></div>
      </div>

      <div className="flex items-start justify-between mb-3 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary/30 via-neon-purple/20 to-accent/30 rounded-lg flex items-center justify-center border border-primary/30 shadow-card relative overflow-hidden group-hover:shadow-glow transition-all duration-300">
            <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
            <span className="font-bold text-primary text-lg relative z-10 text-glow">
              {vault.protocol.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h3 className="font-bold text-sm text-primary group-hover:text-glow transition-all">
              {vault.name}
            </h3>
            <p className="text-xs text-text-muted uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
              {vault.protocol}
            </p>
          </div>
        </div>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSave();
          }}
          className="p-2 hover:bg-primary/10 rounded-lg transition-all duration-300 border border-transparent hover:border-primary/30 group/bookmark"
        >
          <Bookmark 
            size={16} 
            className="text-text-muted group-hover/bookmark:text-accent transition-all duration-300 group-hover/bookmark:drop-shadow-[0_0_8px_rgba(255,0,255,0.8)]" 
          />
        </button>
      </div>

      <div className="flex items-center justify-between mb-3 relative z-10">
        <div className="flex items-center space-x-2">
          <RiskBadge tier={vault.riskTier} />
          <ChainBadge chain={vault.chain} />
        </div>
        
        <div className="text-right">
          <div className="flex items-center space-x-1">
            <TrendingUp size={16} className="text-success animate-pulse-glow" />
            <div className="text-xl font-bold bg-gradient-to-r from-success to-primary bg-clip-text text-transparent text-glow-strong">
              {vault.currentAPY.toFixed(2)}%
            </div>
          </div>
          <div className="text-xs text-text-muted uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
            APY
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm relative z-10">
        <div className="flex items-center space-x-4">
          <div>
            <span className="text-text-muted text-xs uppercase tracking-wider">TVL:</span>
            <span className="ml-1 font-bold text-primary text-glow">{formatTVL(vault.tvl)}</span>
          </div>
          {vault.socialProof && (
            <div className="flex items-center space-x-1">
              <Users size={14} className="text-neon-purple" />
              <span className="text-text-muted text-xs">{vault.socialProof}</span>
            </div>
          )}
        </div>
        
        {isMatched && (
          <span className="text-xs bg-gradient-to-r from-primary to-neon-blue text-bg px-3 py-1 rounded-full font-bold uppercase tracking-wider shadow-glow border border-primary/50">
            ✨ Match
          </span>
        )}
      </div>

      {vault.auditStatus && (
        <div className="mt-3 pt-3 border-t border-primary/20 relative z-10">
          <div className="flex items-center space-x-2">
            <Zap size={12} className="text-success animate-pulse-glow" />
            <span className="text-xs text-text-muted uppercase tracking-wider">Audit:</span>
            <span className="text-xs text-success font-bold text-glow">✓ {vault.auditStatus}</span>
          </div>
        </div>
      )}

      {/* Hover glow effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none"></div>
    </div>
  );
}
