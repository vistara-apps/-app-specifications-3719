import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, Shield, AlertTriangle, TrendingUp, Users, Zap, CheckCircle } from 'lucide-react';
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
        <div className="cyber-panel border-success/50 shadow-glow text-center space-y-6 max-w-sm">
          <div className="w-20 h-20 bg-gradient-to-br from-success to-primary rounded-full flex items-center justify-center mx-auto shadow-glow animate-float">
            <CheckCircle className="text-bg" size={40} strokeWidth={3} />
          </div>
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-success to-primary bg-clip-text text-transparent text-glow-strong uppercase tracking-wider mb-2">
              Deposit Successful!
            </h3>
            <p className="text-text-muted" style={{ fontFamily: 'Courier New, monospace' }}>
              ${depositAmount} deposited into {vault.name}
            </p>
          </div>
          <div className="flex flex-col space-y-2">
            <button className="btn-secondary flex items-center justify-center">
              <ExternalLink size={16} className="mr-2" />
              View Transaction
            </button>
            <button className="btn-primary" onClick={onBack}>
              View My Vaults →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="sticky top-0 bg-surface/95 backdrop-blur-sm p-4 border-b-2 border-primary/30 shadow-card z-40">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-text-muted hover:text-primary transition-all duration-300 font-bold uppercase tracking-wider text-sm group"
        >
          <ArrowLeft size={16} className="group-hover:text-glow transition-all" />
          <span className="group-hover:text-glow">Back to Browse</span>
        </button>
      </div>

      <div className="p-4 space-y-6">
        <div className="cyber-panel shadow-glow">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary/30 via-neon-purple/20 to-accent/30 rounded-lg flex items-center justify-center border-2 border-primary/40 shadow-glow relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
              <span className="font-bold text-primary text-2xl relative z-10 text-glow-strong">
                {vault.protocol.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-strong uppercase tracking-wider">
                {vault.name}
              </h1>
              <p className="text-text-muted uppercase tracking-wider text-sm" style={{ fontFamily: 'Courier New, monospace' }}>
                {vault.protocol}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <RiskBadge tier={vault.riskTier} />
            <ChainBadge chain={vault.chain} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="cyber-panel border-success/40 shadow-card hover:shadow-glow transition-all duration-300 group">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp size={20} className="text-success animate-pulse-glow" />
              <div className="text-sm text-text-muted uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
                Current APY
              </div>
            </div>
            <div className="text-3xl font-bold bg-gradient-to-r from-success to-primary bg-clip-text text-transparent text-glow-strong">
              {vault.currentAPY.toFixed(2)}%
            </div>
          </div>
          <div className="cyber-panel border-primary/40 shadow-card hover:shadow-glow transition-all duration-300 group">
            <div className="flex items-center space-x-2 mb-2">
              <Zap size={20} className="text-primary animate-pulse-glow" />
              <div className="text-sm text-text-muted uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
                TVL
              </div>
            </div>
            <div className="text-3xl font-bold text-primary text-glow">
              ${(vault.tvl / 1e6).toFixed(1)}M
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Shield className="text-accent animate-pulse-glow" size={20} />
            <h3 className="text-lg font-bold text-accent text-glow uppercase tracking-wider">
              Risk Analysis
            </h3>
          </div>
          <div className="cyber-panel border-accent/30 space-y-3">
            <div className="flex items-center justify-between group hover:bg-primary/5 p-2 rounded transition-all">
              <span className="text-sm uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
                Smart Contract Risk
              </span>
              <span className="text-sm text-success font-bold flex items-center space-x-1">
                <CheckCircle size={14} className="animate-pulse-glow" />
                <span className="text-glow">Low</span>
              </span>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
            <div className="flex items-center justify-between group hover:bg-primary/5 p-2 rounded transition-all">
              <span className="text-sm uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
                Audit Status
              </span>
              <span className="text-sm text-success font-bold flex items-center space-x-1">
                <CheckCircle size={14} className="animate-pulse-glow" />
                <span className="text-glow">{vault.auditStatus || 'Audited'}</span>
              </span>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
            <div className="flex items-center justify-between group hover:bg-primary/5 p-2 rounded transition-all">
              <span className="text-sm uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
                Team Transparency
              </span>
              <span className="text-sm text-success font-bold flex items-center space-x-1">
                <CheckCircle size={14} className="animate-pulse-glow" />
                <span className="text-glow">High</span>
              </span>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
            <div className="flex items-center justify-between group hover:bg-primary/5 p-2 rounded transition-all">
              <span className="text-sm uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
                Exploit History
              </span>
              <span className="text-sm text-success font-bold flex items-center space-x-1">
                <CheckCircle size={14} className="animate-pulse-glow" />
                <span className="text-glow">None</span>
              </span>
            </div>
          </div>
        </div>

        {vault.socialProof && (
          <div className="cyber-panel border-neon-purple/30">
            <div className="flex items-center space-x-2 mb-3">
              <Users size={18} className="text-neon-purple animate-pulse-glow" />
              <span className="font-bold text-neon-purple text-glow uppercase tracking-wider">Social Proof</span>
            </div>
            <p className="text-sm text-text-muted" style={{ fontFamily: 'Courier New, monospace' }}>
              {vault.socialProof}
            </p>
          </div>
        )}

        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Zap className="text-primary animate-pulse-glow" size={20} />
            <h3 className="text-lg font-bold text-primary text-glow uppercase tracking-wider">
              Deposit Funds
            </h3>
          </div>
          <div className="cyber-panel border-primary/40 space-y-4">
            <div>
              <label className="block text-sm font-bold mb-2 text-primary uppercase tracking-wider" style={{ fontFamily: 'Courier New, monospace' }}>
                Amount (USD)
              </label>
              <input
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-bg/50 border-2 border-primary/30 rounded-lg px-4 py-3 text-primary font-bold text-lg placeholder-text-muted/50 focus:border-primary focus:shadow-glow focus:outline-none transition-all duration-300"
                style={{ fontFamily: 'Courier New, monospace' }}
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
                {isDepositing ? (
                  <span className="flex items-center justify-center space-x-2">
                    <span className="animate-pulse">Processing</span>
                    <span className="animate-pulse">...</span>
                  </span>
                ) : (
                  'Deposit Now →'
                )}
              </button>
              <button 
                onClick={() => onSave(vault)}
                className="btn-secondary"
              >
                Save
              </button>
            </div>
          </div>
        </div>

        <div className="cyber-panel border-warning/40 bg-warning/5">
          <div className="flex items-start space-x-3">
            <AlertTriangle size={20} className="text-warning mt-0.5 animate-pulse-glow flex-shrink-0" />
            <div className="text-sm">
              <p className="font-bold text-warning mb-2 uppercase tracking-wider text-glow">
                Risk Disclaimer
              </p>
              <p className="text-text-muted leading-relaxed" style={{ fontFamily: 'Courier New, monospace' }}>
                DeFi investments carry risk. Past performance doesn't guarantee future results. Only invest what you can afford to lose.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
