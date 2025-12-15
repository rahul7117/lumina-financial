import React from 'react';
import ReactMarkdown from 'react-markdown';
import { StockData } from '../types';
import MetricCard from './MetricCard';
import VerdictCard from './VerdictCard';
import ChartComponent from './ChartComponent';
import { ArrowUpRight, ArrowDownRight, Globe, Info } from 'lucide-react';

interface AnalysisViewProps {
  data: StockData;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ data }) => {
  const isPositive = data.changePercent.includes('+') || !data.changePercent.includes('-');
  
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Top Banner */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">{data.ticker}</h1>
            <p className="text-zinc-400 text-lg">{data.companyName}</p>
          </div>
          <div className="flex flex-col items-start md:items-end">
             <div className="flex items-baseline gap-3">
                <span className="text-4xl font-mono font-medium text-white">{data.price}</span>
                <span className="text-sm font-medium text-zinc-500">{data.currency}</span>
             </div>
             <div className={`flex items-center gap-1 font-mono text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {data.changePercent}
             </div>
          </div>
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
           <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 whitespace-nowrap">
             Last Updated: {data.lastUpdated}
           </span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Left Column: Chart & Fundamentals */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Chart Section */}
          <div className="bg-surface border border-border rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-widest">Price Action Simulation</h3>
              <span className={`text-xs px-2 py-1 rounded border ${
                data.technicals.trend === 'Bullish' ? 'border-green-500/30 text-green-400 bg-green-500/10' :
                data.technicals.trend === 'Bearish' ? 'border-red-500/30 text-red-400 bg-red-500/10' :
                'border-yellow-500/30 text-yellow-400 bg-yellow-500/10'
              }`}>
                Trend: {data.technicals.trend}
              </span>
            </div>
            <ChartComponent trend={data.technicals.trend} currentPrice={data.price} />
          </div>

          {/* Fundamentals Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <MetricCard label="Market Cap" value={data.fundamentals.marketCap} />
            <MetricCard label="P/E Ratio" value={data.fundamentals.peRatio} />
            <MetricCard label="EPS" value={data.fundamentals.eps} />
            <MetricCard label="Div Yield" value={data.fundamentals.dividendYield} />
            <MetricCard label="RSI (14)" value={data.technicals.rsi} 
              trend={parseInt(data.technicals.rsi) > 70 ? 'down' : parseInt(data.technicals.rsi) < 30 ? 'up' : 'neutral'}
              subValue={parseInt(data.technicals.rsi) > 70 ? 'Overbought' : parseInt(data.technicals.rsi) < 30 ? 'Oversold' : 'Neutral'}
            />
             <MetricCard label="MACD" value={data.technicals.macd} />
          </div>

        </div>

        {/* Right Column: AI Verdict & Key Levels */}
        <div className="space-y-6">
           <VerdictCard analysis={data.aiAnalysis} />

           <div className="bg-surface border border-border rounded-2xl p-6">
             <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-widest mb-4">Key Technical Levels</h3>
             <div className="space-y-4">
               <div className="flex justify-between items-center pb-3 border-b border-white/5">
                 <span className="text-zinc-400 text-sm">Resistance</span>
                 <span className="font-mono text-red-400">{data.technicals.resistance}</span>
               </div>
               <div className="flex justify-between items-center pb-3 border-b border-white/5">
                 <span className="text-zinc-400 text-sm">Support</span>
                 <span className="font-mono text-green-400">{data.technicals.support}</span>
               </div>
               <div className="flex justify-between items-center pb-3 border-b border-white/5">
                 <span className="text-zinc-400 text-sm">50 DMA</span>
                 <span className="font-mono text-white">{data.technicals.fiftyDMA}</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-zinc-400 text-sm">200 DMA</span>
                 <span className="font-mono text-white">{data.technicals.twoHundredDMA}</span>
               </div>
             </div>
           </div>

           <div className="bg-surface border border-border rounded-2xl p-6">
             <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-widest mb-4">Company Profile</h3>
             <p className="text-sm text-zinc-300 leading-relaxed">{data.summary}</p>
           </div>
        </div>
      </div>

      {/* Deep Dive Analysis */}
      <div className="bg-surface border border-border rounded-2xl p-8 mb-12">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Info className="w-6 h-6 text-zinc-500" />
          Deep Dive Analysis
        </h2>
        <div className="prose prose-invert prose-zinc max-w-none 
          prose-headings:font-semibold prose-headings:tracking-tight 
          prose-p:text-zinc-300 prose-p:leading-7
          prose-strong:text-white prose-strong:font-medium
          prose-ul:text-zinc-300 prose-li:marker:text-zinc-500">
          <ReactMarkdown>{data.analysisText}</ReactMarkdown>
        </div>
      </div>

      {/* Sources & Disclaimer */}
      <div className="border-t border-border pt-8 pb-12">
        {data.sources.length > 0 && (
          <div className="mb-8">
            <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Sources</h4>
            <div className="flex flex-wrap gap-2">
              {data.sources.map((source, idx) => (
                <a 
                  key={idx} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-md text-xs text-zinc-400 transition-colors"
                >
                  <Globe className="w-3 h-3" />
                  <span className="truncate max-w-[200px]">{source.title}</span>
                </a>
              ))}
            </div>
          </div>
        )}
        
        <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-800">
          <p className="text-xs text-zinc-500 leading-relaxed text-center">
            <span className="font-bold text-zinc-400">DISCLAIMER:</span> This application uses artificial intelligence to analyze financial data. The information provided is for educational and informational purposes only and does not constitute financial advice, investment recommendations, or an offer to buy or sell securities. AI predictions may be inaccurate. Always conduct your own research or consult with a qualified financial advisor before making investment decisions.
          </p>
        </div>
      </div>

    </div>
  );
};

export default AnalysisView;
