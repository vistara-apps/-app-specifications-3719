import React from 'react';
import { Hexagon } from 'lucide-react';

export function ChainBadge({ chain }) {
  const getChainConfig = (chain) => {
    switch (chain) {
      case 'base':
        return { 
          name: 'Base', 
          color: 'bg-neon-blue/20 text-neon-blue border-neon-blue/40',
          glow: 'shadow-[0_0_10px_rgba(0,150,255,0.3)]'
        };
      case 'arbitrum':
        return { 
          name: 'Arbitrum', 
          color: 'bg-primary/20 text-primary border-primary/40',
          glow: 'shadow-[0_0_10px_rgba(0,255,255,0.3)]'
        };
      case 'polygon':
        return { 
          name: 'Polygon', 
          color: 'bg-neon-purple/20 text-neon-purple border-neon-purple/40',
          glow: 'shadow-[0_0_10px_rgba(150,0,255,0.3)]'
        };
      case 'ethereum':
        return { 
          name: 'Ethereum', 
          color: 'bg-text-muted/20 text-text-muted border-text-muted/40',
          glow: 'shadow-[0_0_10px_rgba(150,150,150,0.3)]'
        };
      default:
        return { 
          name: chain, 
          color: 'bg-text-muted/20 text-text-muted border-text-muted/40',
          glow: 'shadow-[0_0_10px_rgba(150,150,150,0.3)]'
        };
    }
  };

  const config = getChainConfig(chain);

  return (
    <span className={`px-3 py-1 text-xs font-bold rounded-full border uppercase tracking-wider ${config.color} ${config.glow} transition-all duration-300 hover:scale-105 inline-flex items-center space-x-1`}>
      <Hexagon size={10} fill="currentColor" />
      <span>{config.name}</span>
    </span>
  );
}
