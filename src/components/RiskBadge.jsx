import React from 'react';
import { Shield, AlertTriangle, AlertCircle } from 'lucide-react';

export function RiskBadge({ tier }) {
  const getConfig = (tier) => {
    switch (tier) {
      case 'safe':
      case 'conservative':
        return {
          icon: Shield,
          emoji: '🟢',
          label: 'Safe',
          className: 'risk-safe'
        };
      case 'caution':
      case 'moderate':
        return {
          icon: AlertTriangle,
          emoji: '🟡',
          label: 'Caution',
          className: 'risk-caution'
        };
      case 'high':
      case 'aggressive':
        return {
          icon: AlertCircle,
          emoji: '🔴',
          label: 'High Risk',
          className: 'risk-high'
        };
      default:
        return {
          icon: Shield,
          emoji: '🟢',
          label: 'Safe',
          className: 'risk-safe'
        };
    }
  };

  const config = getConfig(tier);
  const Icon = config.icon;

  return (
    <span className={`risk-badge ${config.className} animate-pulse-glow`}>
      <Icon size={12} strokeWidth={3} />
      <span>{config.label}</span>
    </span>
  );
}
