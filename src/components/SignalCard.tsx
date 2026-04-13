import React from 'react';
import { motion } from 'motion/react';
import { SignalResponse } from '../constants';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { TrendingUp, TrendingDown, AlertCircle, Clock, Zap } from 'lucide-react';

interface SignalCardProps {
  signal: SignalResponse | null;
  loading: boolean;
}

export const SignalCard: React.FC<SignalCardProps> = ({ signal, loading }) => {
  if (loading) {
    return (
      <Card className="border-dashed border-primary/50 bg-primary/5">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Zap className="w-8 h-8 text-primary animate-bounce mb-4" />
          <p className="text-sm font-mono text-muted-foreground animate-pulse">ANALYZING OTC MARKET DATA...</p>
        </CardContent>
      </Card>
    );
  }

  if (!signal) {
    return (
      <Card className="bg-card/50 border-border">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <AlertCircle className="w-8 h-8 text-muted-foreground mb-4" />
          <p className="text-sm font-mono text-muted-foreground">Select a pair and click "Generate Signal" to begin.</p>
        </CardContent>
      </Card>
    );
  }

  const isBuy = signal.signal === 'BUY';
  const isNoTrade = signal.signal === 'NO TRADE';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className={`overflow-hidden border-2 ${
        isNoTrade ? 'border-muted' : isBuy ? 'border-green-500/50' : 'border-red-500/50'
      }`}>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg font-mono flex items-center gap-2">
              {signal.botName}
              <Badge variant="outline" className="text-[10px] uppercase tracking-tighter">
                {signal.timeframe || 'M5'} Signal
              </Badge>
            </CardTitle>
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <Clock className="w-3 h-3" />
              {new Date().toLocaleTimeString()}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs font-mono text-muted-foreground uppercase">Asset Pair</p>
              <p className="text-2xl font-bold font-mono">{signal.pair}</p>
            </div>
            <div className="text-right space-y-1">
              <p className="text-xs font-mono text-muted-foreground uppercase">Confidence</p>
              <p className={`text-2xl font-bold font-mono ${signal.confidence >= 90 ? 'text-green-500' : 'text-yellow-500'}`}>
                {signal.confidence}%
              </p>
            </div>
          </div>

          <div className={`p-6 rounded-xl flex flex-col items-center justify-center gap-4 ${
            isNoTrade ? 'bg-muted/20' : isBuy ? 'bg-green-500/10' : 'bg-red-500/10'
          }`}>
            <div className="flex items-center gap-3">
              {isNoTrade ? (
                <AlertCircle className="w-10 h-10 text-muted-foreground" />
              ) : isBuy ? (
                <TrendingUp className="w-10 h-10 text-green-500" />
              ) : (
                <TrendingDown className="w-10 h-10 text-red-500" />
              )}
              <span className={`text-5xl font-black italic tracking-tighter ${
                isNoTrade ? 'text-muted-foreground' : isBuy ? 'text-green-500' : 'text-red-500'
              }`}>
                {isNoTrade ? 'NO TRADE' : isBuy ? 'CALL / UP' : 'PUT / DOWN'}
              </span>
            </div>
            {!isNoTrade && (
              <p className="text-sm font-mono font-bold uppercase tracking-widest">
                EXPIRY: {signal.expiry}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono text-muted-foreground uppercase">Analysis Reason</p>
            <p className="text-sm leading-relaxed text-foreground/80 bg-muted/30 p-3 rounded-lg border border-border/50 italic">
              "{signal.reason}"
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
