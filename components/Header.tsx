import React from 'react';
import { Activity, Search } from 'lucide-react';

interface HeaderProps {
  onSearch: (ticker: string) => void;
  isLoading: boolean;
}

const Header: React.FC<HeaderProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim().toUpperCase());
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
             <Activity className="w-5 h-5 text-black" />
          </div>
          <span className="font-semibold text-lg tracking-tight hidden sm:block">LUMINA</span>
        </div>

        <form onSubmit={handleSubmit} className="relative w-full max-w-md mx-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search ticker (e.g., AAPL, RELIANCE, TSLA)..."
            className="w-full bg-surface border border-border rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-white/40 transition-colors text-white placeholder-zinc-500"
            disabled={isLoading}
          />
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-zinc-500" />
        </form>

        <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 hidden sm:flex">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            MARKET OPEN
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
