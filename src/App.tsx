import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Activity, 
  ShieldCheck, 
  History, 
  LayoutDashboard, 
  Settings, 
  Info,
  ChevronRight,
  BarChart3,
  Globe
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Separator } from './components/ui/separator';
import { ScrollArea } from './components/ui/scroll-area';
import { Badge } from './components/ui/badge';
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "./components/ui/tabs";
import { PairSelector } from './components/PairSelector';
import { SignalCard } from './components/SignalCard';
import { MarketChart } from './components/MarketChart';
import { generateSignal } from './services/geminiService';
import { SignalResponse, SUPPORTED_PAIRS, Timeframe, TIMEFRAMES } from './constants';

export default function App() {
  const [selectedPair, setSelectedPair] = useState(SUPPORTED_PAIRS[0]);
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>("M5");
  const [currentSignal, setCurrentSignal] = useState<SignalResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<SignalResponse[]>([]);

  const handleGenerateSignal = async () => {
    setLoading(true);
    const signal = await generateSignal(selectedPair, selectedTimeframe);
    setCurrentSignal(signal);
    setHistory(prev => [signal, ...prev].slice(0, 10));
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-foreground selection:bg-primary/30 dark">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(var(--primary),0.3)]">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter uppercase italic">Leader Pro Bot</h1>
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">OTC Binary Signal Engine v5.0 | 90% CONFIDENCE</p>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-400" />
              <div className="flex gap-2">
                <Badge variant="outline" className="text-[8px] border-blue-500/30 text-blue-400">QUOTEX</Badge>
                <Badge variant="outline" className="text-[8px] border-blue-500/30 text-blue-400">POCKET OPTION</Badge>
                <Badge variant="outline" className="text-[8px] border-blue-500/30 text-blue-400">EXPERT OPTION</Badge>
              </div>
            </div>
            <Separator orientation="vertical" className="h-4" />
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-500" />
              <span className="text-xs font-mono text-muted-foreground">ENGINE STATUS: <span className="text-green-500">OPTIMAL</span></span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Controls & Chart */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end bg-card/20 p-6 rounded-2xl border border-border/50">
              <div className="md:col-span-5">
                <PairSelector value={selectedPair} onChange={setSelectedPair} />
              </div>
              <div className="md:col-span-3 space-y-2">
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest ml-1">
                  Timeframe
                </label>
                <Tabs value={selectedTimeframe} onValueChange={(v) => setSelectedTimeframe(v as Timeframe)} className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-card border border-border">
                    <TabsTrigger value="M1" className="font-mono text-xs">M1</TabsTrigger>
                    <TabsTrigger value="M5" className="font-mono text-xs">M5</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <div className="md:col-span-4">
                <Button 
                  onClick={handleGenerateSignal} 
                  disabled={loading}
                  className="w-full h-10 font-mono font-bold uppercase tracking-widest group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {loading ? 'Processing...' : 'Generate Signal'}
                    {!loading && <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Button>
              </div>
            </div>

            <MarketChart pair={selectedPair} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card/30 border border-border/50 p-6 rounded-2xl space-y-4">
                <div className="flex items-center gap-2 text-primary">
                  <BarChart3 className="w-5 h-5" />
                  <h3 className="font-mono font-bold uppercase text-sm">Strategy Metrics</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Trend Alignment', value: '96%' },
                    { label: 'Momentum Score', value: '92%' },
                    { label: 'Volatility Index', value: 'High' },
                    { label: 'S/R Strength', value: 'Premium' },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-center text-xs font-mono">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="text-foreground">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-card/30 border border-border/50 p-6 rounded-2xl space-y-4">
                <div className="flex items-center gap-2 text-primary">
                  <Info className="w-5 h-5" />
                  <h3 className="font-mono font-bold uppercase text-sm">System Info</h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed font-mono">
                  Leader Pro Bot v5.0 is optimized for Quotex, Pocket Option, and Expert Option. It enforces a strict 90% confidence threshold for all OTC market signals across M1 and M5 timeframes.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Signal & History */}
          <div className="lg:col-span-4 space-y-8">
            <SignalCard signal={currentSignal} loading={loading} />

            <div className="bg-card/30 border border-border/50 rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-border/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History className="w-4 h-4 text-muted-foreground" />
                  <h3 className="font-mono font-bold uppercase text-xs">Signal History</h3>
                </div>
                <Badge variant="secondary" className="text-[10px]">{history.length} Recent</Badge>
              </div>
              <ScrollArea className="h-[400px]">
                <div className="p-4 space-y-3">
                  <AnimatePresence initial={false}>
                    {history.length === 0 ? (
                      <p className="text-center py-8 text-xs font-mono text-muted-foreground">No history yet.</p>
                    ) : (
                      history.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border/30"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <p className="text-xs font-mono font-bold">{item.pair}</p>
                              <Badge variant="outline" className="text-[8px] h-4 px-1">{item.timeframe}</Badge>
                            </div>
                            <p className="text-[10px] font-mono text-muted-foreground">{item.expiry} Exp.</p>
                          </div>
                          <div className="text-right space-y-1">
                            <Badge className={
                              item.signal === 'BUY' ? 'bg-green-500/20 text-green-500' : 
                              item.signal === 'SELL' ? 'bg-red-500/20 text-red-500' : 
                              'bg-muted text-muted-foreground'
                            }>
                              {item.signal === 'BUY' ? 'CALL' : item.signal === 'SELL' ? 'PUT' : 'NONE'}
                            </Badge>
                            <p className="text-[10px] font-mono text-muted-foreground">{item.confidence}% Conf.</p>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </ScrollArea>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 mt-12 bg-card/10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="w-4 h-4 text-muted-foreground" />
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">© 2026 LEADER PRO BOT SYSTEMS | OTC SPECIALIST</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-[10px] font-mono text-muted-foreground hover:text-primary uppercase tracking-widest">Terms</a>
            <a href="#" className="text-[10px] font-mono text-muted-foreground hover:text-primary uppercase tracking-widest">Privacy</a>
            <a href="#" className="text-[10px] font-mono text-muted-foreground hover:text-primary uppercase tracking-widest">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
