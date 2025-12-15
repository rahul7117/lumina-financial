export interface StockData {
  ticker: string;
  companyName: string;
  price: string;
  changePercent: string;
  currency: string;
  lastUpdated: string;
  summary: string;
  fundamentals: {
    peRatio: string;
    marketCap: string;
    eps: string;
    dividendYield: string;
    revenueGrowth: string;
    roe: string;
  };
  technicals: {
    rsi: string;
    macd: string;
    trend: 'Bullish' | 'Bearish' | 'Neutral';
    support: string;
    resistance: string;
    fiftyDMA: string;
    twoHundredDMA: string;
  };
  aiAnalysis: {
    rating: 'Strong Buy' | 'Buy' | 'Hold' | 'Avoid' | 'Risky' | 'Sell';
    riskLevel: 'Low' | 'Medium' | 'High' | 'Extreme';
    pros: string[];
    cons: string[];
    outlook: string;
    investorType: 'Beginner' | 'Moderate' | 'Aggressive';
    confidenceScore: number;
  };
  analysisText: string;
  sources: { uri: string; title: string }[];
}

export interface ChartPoint {
  date: string;
  price: number;
}
