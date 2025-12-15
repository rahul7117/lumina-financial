import React from 'react';
import { StockData } from '../types';
import { Shield, TrendingUp, TrendingDown, AlertTriangle, Target } from 'lucide-react';

interface VerdictCardProps {
  analysis: StockData['aiAnalysis'];
}

const VerdictCard: React.FC<VerdictCardProps> = ({ analysis }) => {
  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'Strong Buy': return 'bg-emerald-500 text-black';
      case 'Buy': return 'bg-green-500 text-black';
      case 'Hold': return 'bg-yellow-500 text-black';
      case 'Avoid': return 'bg-orange-500 text-black';
      case 'Risky': return 'bg-red-500 text-white';
      case 'Sell': return 'bg-red-600 text-white';
      default: return 'bg-zinc-500 text-white';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-emerald-400';
      case 'Medium': return 'text-yellow-400';
      case 'High': return 'text-orange-400';
      case 'Extreme': return 'text-red-500';
      default: return 'text-zinc-400';
    }
  };

  return (
    <div className="bg-gradient-to-br from-surface to-zinc-900 border border-border rounded-2xl p-6 relative overflow-hidden group">
      {/* Background Glow */}
      <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-b ${analysis.rating.includes('Buy') ? 'from-emerald-500/10' : 'from-red-500/10'} to-transparent blur-3xl rounded-full -translate-y-1/2 translate-x-1/2`}></div>
      
      <div className="relative z-10 flex flex-col h-full justify-between gap-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-zinc-400 text-sm font-medium uppercase tracking-widest mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4" /> AI Investment Verdict
            </h3>
            <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold tracking-wide shadow-lg ${getRatingColor(analysis.rating)}`}>
              {analysis.rating.toUpperCase()}
            </div>
          </div>
          <div className="text-right">
            <div className="text-zinc-400 text-xs mb-1">Confidence Score</div>
            <div className="text-2xl font-mono font-bold">{analysis.confidenceScore}%</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-black/20 p-3 rounded-lg border border-white/5">
             <div className="text-zinc-500 text-xs mb-1">Risk Profile</div>
             <div className={`font-medium flex items-center gap-2 ${getRiskColor(analysis.riskLevel)}`}>
               <AlertTriangle className="w-4 h-4" />
               {analysis.riskLevel}
             </div>
          </div>
          <div className="bg-black/20 p-3 rounded-lg border border-white/5">
             <div className="text-zinc-500 text-xs mb-1">Outlook</div>
             <div className="font-medium text-white flex items-center gap-2">
               <Target className="w-4 h-4" />
               {analysis.outlook}
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-emerald-400 font-medium mb-2 block flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Upside
            </span>
            <ul className="space-y-1">
              {analysis.pros.slice(0, 3).map((pro, i) => (
                <li key={i} className="text-zinc-300 pl-2 border-l-2 border-emerald-500/30 line-clamp-1">{pro}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="text-red-400 font-medium mb-2 block flex items-center gap-1">
              <TrendingDown className="w-3 h-3" /> Downside
            </span>
            <ul className="space-y-1">
              {analysis.cons.slice(0, 3).map((con, i) => (
                <li key={i} className="text-zinc-300 pl-2 border-l-2 border-red-500/30 line-clamp-1">{con}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerdictCard;
