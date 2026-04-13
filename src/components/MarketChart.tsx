import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface MarketChartProps {
  pair: string;
}

export const MarketChart: React.FC<MarketChartProps> = ({ pair }) => {
  const data = useMemo(() => {
    const base = 1.0850;
    return Array.from({ length: 20 }, (_, i) => ({
      time: `${i}:00`,
      price: base + Math.random() * 0.0020 - 0.0010,
    }));
  }, [pair]);

  return (
    <div className="h-[300px] w-full bg-card/50 rounded-xl p-4 border border-border">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider">{pair} Live Feed</h3>
        <div className="flex gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-mono text-muted-foreground">LIVE</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke="#666" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            domain={['auto', 'auto']} 
            stroke="#666" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
            tickFormatter={(val) => val.toFixed(4)}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
            itemStyle={{ color: '#fff', fontSize: '12px' }}
            labelStyle={{ color: '#666', fontSize: '10px' }}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#3b82f6" 
            strokeWidth={2} 
            dot={false}
            animationDuration={1000}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
