import React, { useState } from 'react';
import Header from './components/Header';
import AnalysisView from './components/AnalysisView';
import { analyzeStock } from './services/geminiService';
import { StockData } from './types';
import { Loader2, TrendingUp, BarChart3, PieChart } from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<StockData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (ticker: string) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);
    setData(null);

    try {
      const result = await analyzeStock(ticker);
      setData(result);
    } catch (err: any) {
      setError(err.message || "Failed to analyze stock. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-white/20">
      <Header onSearch={handleSearch} isLoading={loading} />

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 py-8">
        
        {!hasSearched && (
          <div className="flex flex-col items-center justify-center h-[70vh] text-center space-y-8 animate-in fade-in duration-700">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
              <h1 className="relative text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
                Market Intelligence<br/>Reimagined.
              </h1>
            </div>
            <p className="text-zinc-400 max-w-xl text-lg">
              Institutional-grade financial analysis powered by advanced AI. 
              Real-time data, technical breakdowns, and clear investment verdicts.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl mt-12">
              {[
                { icon: TrendingUp, title: "Real-Time Data", desc: "Live prices & market moves" },
                { icon: BarChart3, title: "Technical Analysis", desc: "RSI, MACD & Moving Averages" },
                { icon: PieChart, title: "Fundamental Health", desc: "Balance sheet & growth metrics" }
              ].map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col items-center gap-3 hover:bg-zinc-900 transition-colors">
                  <div className="p-3 rounded-full bg-zinc-800 text-white">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-zinc-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center h-[60vh] animate-in fade-in duration-300">
            <Loader2 className="w-12 h-12 text-white animate-spin mb-4" />
            <h2 className="text-xl font-medium text-white">Analyzing Market Data...</h2>
            <div className="mt-2 flex flex-col items-center gap-1 text-sm text-zinc-500 font-mono">
              <span className="animate-pulse">Reading Balance Sheets...</span>
              <span className="animate-pulse delay-75">Calculating Technical Indicators...</span>
              <span className="animate-pulse delay-150">Scanning News Sentiment...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center h-[50vh] animate-in fade-in">
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-8 text-center max-w-md">
              <h2 className="text-red-400 text-xl font-semibold mb-2">Analysis Failed</h2>
              <p className="text-zinc-400 mb-6">{error}</p>
              <button 
                onClick={() => setHasSearched(false)}
                className="px-6 py-2 bg-white text-black font-medium rounded-full hover:bg-zinc-200 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {data && !loading && (
          <AnalysisView data={data} />
        )}

      </main>
    </div>
  );
};

export default App;
