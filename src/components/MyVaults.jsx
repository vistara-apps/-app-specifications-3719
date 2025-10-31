import React from 'react';
import { VaultCard } from './VaultCard';
import { TrendingUp, Plus } from 'lucide-react';

export function MyVaults({ vaults, onVaultSelect }) {
  const totalValue = vaults.reduce((sum, vault) => sum + (vault.userBalance || 0), 0);
  const totalEarnings = vaults.reduce((sum, vault) => sum + (vault.earnings || 0), 0);

  if (vaults.length === 0) {
    return (
      <div className="p-4">
        <div className="text-center py-12 space-y-4">
          <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto">
            <TrendingUp size={24} className="text-text-muted" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">No vaults yet</h3>
            <p className="text-text-muted text-sm">
              Discover and save vaults to start earning yield
            </p>
          </div>
          <button 
            className="btn-primary"
            onClick={() => window.location.hash = 'browse'}
          >
            <Plus size={16} className="mr-2" />
            Browse Vaults
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      <div className="bg-surface p-4 rounded-lg">
        <h2 className="text-lg font-semibold mb-4">Portfolio Overview</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-2xl font-bold text-primary">${totalValue.toLocaleString()}</div>
            <div className="text-sm text-text-muted">Total Value</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-success">+${totalEarnings.toLocaleString()}</div>
            <div className="text-sm text-text-muted">Total Earnings</div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Saved Vaults ({vaults.length})</h3>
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
  );
}