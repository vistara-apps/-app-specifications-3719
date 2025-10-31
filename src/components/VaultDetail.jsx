import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, Shield, AlertTriangle, TrendingUp, Users } from 'lucide-react';
import { RiskBadge } from './RiskBadge';
import { ChainBadge } from './ChainBadge';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function VaultDetail({ vault, onBack, onSave }) {
  const [depositAmount, setDepositAmount] = useState('');
  const [isDepositing, setIsDepositing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { createSession } = usePaymentContext();

  const handleDeposit = async () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) return;
    
    setIsDepositing(true);
    try {
      // Simulate payment/deposit process
      await createSession();
      
      // Simulate transaction processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onBack();
      }, 3000);
    } catch (error) {
      console.error('Deposit failed:', error);
    } finally {
      setIsDepositing(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="p-4 flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto">
            <span className="text-2xl">✅</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Deposit Successful!</h3>
            <p className="text-text-muted">
              ${depositAmount} deposited into {vault.name}
            </p>
          </div>
          <div className="flex space-x-2">
            <button className="btn-secondary">
              <ExternalLink size={16} className="mr-2" />
              View Transaction
            </button>
            <button className="btn-primary" onClick={onBack}>
              View My Vaults
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="sticky top-0 bg-bg/95 backdrop-blur-sm p-4 border-b border-gray-800">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-text-muted hover:text-text transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Browse</span>
        </button>
      </div>

      <div className="p-4 space-y-6">
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <span className="font-bold text-primary text-lg">
                {vault.protocol.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h1 className="text-xl font-bold">{vault.name}</h1>
              <p className="text-text-muted">{vault.protocol}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <RiskBadge tier={vault.riskTier} />
            <ChainBadge chain={vault.chain} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface p-4 rounded-lg">
            <div className="text-2xl font-bold text-primary">{vault.currentAPY.toFixed(2)}%</div>
            <div className="text-sm text-text-muted">Current APY</div>
          </div>
          <div className="bg-surface p-4 rounded-lg">
            <div className="text-2xl font-bold">${(vault.tvl / 1e6).toFixed(1)}M</div>
            <div className="text-sm text-text-muted">Total Value Locked</div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Risk Analysis</h3>
          <div className="bg-surface p-4 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Smart Contract Risk</span>
              <span className="text-sm text-success">Low ✓</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Audit Status</span>
              <span className="text-sm text-success">{vault.auditStatus || 'Audited'} ✓</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Team Transparency</span>
              <span className="text-sm text-success">High ✓</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Exploit History</span>
              <span className="text-sm text-success">None ✓</span>
            </div>
          </div>
        </div>

        {vault.socialProof && (
          <div className="bg-surface p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Users size={16} className="text-text-muted" />
              <span className="font-medium">Social Proof</span>
            </div>
            <p className="text-sm text-text-muted">{vault.socialProof}</p>
          </div>
        )}

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Deposit</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-2">Amount (USD)</label>
              <input
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-surface border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:border-primary focus:outline-none"
              />
            </div>
            
            <div className="flex space-x-2">
              <button 
                onClick={handleDeposit}
                disabled={!depositAmount || parseFloat(depositAmount) <= 0 || isDepositing}
                className={`flex-1 btn-primary ${
                  isDepositing ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isDepositing ? 'Processing...' : 'Deposit Now'}
              </button>
              <button 
                onClick={() => onSave(vault)}
                className="btn-secondary"
              >
                Save for Later
              </button>
            </div>
          </div>
        </div>

        <div className="bg-warning/10 border border-warning/20 p-4 rounded-lg">
          <div className="flex items-start space-x-2">
            <AlertTriangle size={16} className="text-warning mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-warning mb-1">Risk Disclaimer</p>
              <p className="text-text-muted">
                DeFi investments carry risk. Past performance doesn't guarantee future results. Only invest what you can afford to lose.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}