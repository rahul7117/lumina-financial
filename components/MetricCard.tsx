import React from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, subValue, trend }) => {
  return (
    <div className="bg-surface border border-border p-4 rounded-xl flex flex-col gap-1 hover:border-zinc-700 transition-colors">
      <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">{label}</span>
      <span className="text-xl font-mono font-medium text-white">{value}</span>
      {subValue && (
        <span className={`text-xs ${
          trend === 'up' ? 'text-green-400' : 
          trend === 'down' ? 'text-red-400' : 'text-zinc-400'
        }`}>
          {subValue}
        </span>
      )}
    </div>
  );
};

export default MetricCard;
