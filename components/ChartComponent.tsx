import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartComponentProps {
  trend: 'Bullish' | 'Bearish' | 'Neutral';
  currentPrice: string;
}

const ChartComponent: React.FC<ChartComponentProps> = ({ trend, currentPrice }) => {
  // Generate mock data based on trend to simulate a visual representation
  // Since we don't have historical data API, we simulate a pattern matching the analysis
  const data = useMemo(() => {
    const points = 30;
    const basePrice = parseFloat(currentPrice.replace(/,/g, '').replace(/[^0-9.]/g, '')) || 100;
    const volatility = basePrice * 0.02;
    const data = [];
    
    let current = basePrice;
    // Walk backwards
    for (let i = points; i >= 0; i--) {
      let change = (Math.random() - 0.5) * volatility;
      
      // Bias based on trend
      if (trend === 'Bullish') change -= (basePrice * 0.005); // Past was lower
      if (trend === 'Bearish') change += (basePrice * 0.005); // Past was higher
      
      current += change;
      
      data.unshift({
        day: `T-${i}`,
        price: current
      });
    }
    // Ensure last point matches current price somewhat (smooth transition)
    data[data.length-1].price = basePrice;
    return data;
  }, [trend, currentPrice]);

  const color = trend === 'Bullish' ? '#10b981' : trend === 'Bearish' ? '#ef4444' : '#f59e0b';

  return (
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis 
            dataKey="day" 
            hide 
          />
          <YAxis 
            domain={['auto', 'auto']} 
            orientation="right" 
            tick={{ fill: '#71717a', fontSize: 10, fontFamily: 'monospace' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => value.toFixed(1)}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
            itemStyle={{ color: '#fff', fontFamily: 'monospace' }}
            labelStyle={{ display: 'none' }}
            formatter={(value: number) => [value.toFixed(2), 'Price']}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke={color} 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorPrice)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartComponent;
