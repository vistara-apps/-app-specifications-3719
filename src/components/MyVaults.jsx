import React from 'react';
import { VaultCard } from './VaultCard';
import { TrendingUp, Plus, Zap, DollarSign, Sparkles } from 'lucide-react';

export function MyVaults({ vaults, onVaultSelect }) {
  const totalValue = vaults.reduce((sum, vault) => sum + (vault.userBalance || 0), 0);
  const totalEarnings = vaults.reduce((sum, vault) => sum + (vault.earnings || 0), 0);

  if (vaults.length === 0) {
    return (
      <div className="p-4">
        <div className="cyber-panel border-primary/40 text-center py-12 space-y-6">
          <div className="w-20 h-20 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full flex items-center justify-center mx-auto border-2 border-primary/40 shadow-glow animate-float">
            <TrendingUp size={32} className="text-primary text-glow" strokeWidth={3} />
          </div>
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-strong uppercase tracking-wider mb-3">
              No Vaults Yet
            </h3>
            <p className="text-text-muted text-sm max-w-xs mx-auto" style={{ fontFamily: 'Courier New, monospace' }}>
              &gt; Discover and save vaults to start earning yield
            </p>
          </div>
          <button 
            className="btn-primary inline-flex items-center"
            onClick={() => window.location.hash = 'browse'}
          >
            <Plus size={18} className="mr-2" />
            Browse Vaults
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      <div className="cyber-panel border-primary/40 shadow-glow">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="text-accent animate-pulse-glow" size={24} />
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-strong uppercase tracking-wider">
            Portfolio Overview
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="cyber-panel border-primary/30 bg-primary/5">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign size={18} className="text-primary animate-pulse-glow" />
              <div className="text-xs text-text-muted uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
                Total Value
              </div>
            </div>
            <div className="text-3xl font-bold text-primary text-glow">
              ${totalValue.toLocaleString()}
            </div>
          </div>
          <div className="cyber-panel border-success/30 bg-success/5">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp size={18} className="text-success animate-pulse-glow" />
              <div className="text-xs text-text-muted uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
                Earnings
              </div>
            </div>
            <div className="text-3xl font-bold text-success text-glow">
              +${totalEarnings.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Zap className="text-primary text-glow" size={20} />
          <h3 className="text-lg font-bold text-primary text-glow uppercase tracking-wider">
            Saved Vaults ({vaults.length})
          </h3>
        </div>
        <div className="space-y-3">
          {vaults.map(vault => (
            <VaultCard
              key={vault.id}
              vault={vault}
              onClick={() => onVaultSelect(vault)}
              onSave={() => {}} // Already saved
            />
          ))}
        </div>
      </div>
    </div>
  );
}
