import React from 'react';

export function ChainBadge({ chain }) {
  const getChainConfig = (chain) => {
    switch (chain) {
      case 'base':
        return { name: 'Base', color: 'bg-blue-500/20 text-blue-400' };
      case 'arbitrum':
        return { name: 'Arbitrum', color: 'bg-blue-600/20 text-blue-300' };
      case 'polygon':
        return { name: 'Polygon', color: 'bg-purple-500/20 text-purple-400' };
      case 'ethereum':
        return { name: 'Ethereum', color: 'bg-gray-500/20 text-gray-400' };
      default:
        return { name: chain, color: 'bg-gray-500/20 text-gray-400' };
    }
  };

  const config = getChainConfig(chain);

  return (
    <span className={`px-2 py-1 text-xs font-medium rounded ${config.color}`}>
      {config.name}
    </span>
  );
}