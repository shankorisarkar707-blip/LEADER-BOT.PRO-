export const SUPPORTED_PAIRS = [
  "EURUSD-OTC", "GBPUSD-OTC", "USDJPY-OTC", "AUDUSD-OTC", "USDCAD-OTC",
  "USDCHF-OTC", "NZDUSD-OTC", "EURGBP-OTC", "EURJPY-OTC", "GBPJPY-OTC",
  "AUDJPY-OTC", "CADJPY-OTC", "CHFJPY-OTC", "EURAUD-OTC", "GBPAUD-OTC",
  "EURCAD-OTC", "GBPCAD-OTC", "AUDCAD-OTC", "AUDCHF-OTC", "CADCHF-OTC",
  "EURCHF-OTC", "GBPCHF-OTC", "NZDJPY-OTC", "NZDCAD-OTC", "NZDCHF-OTC",
  "EURNZD-OTC", "GBPNZD-OTC", "AUDNZD-OTC", "USDTRY-OTC"
];

export const TIMEFRAMES = ["M1", "M5"] as const;
export type Timeframe = typeof TIMEFRAMES[number];

export interface SignalResponse {
  botName: string;
  pair: string;
  signal: "BUY" | "SELL" | "NO TRADE";
  confidence: number;
  expiry: string;
  reason: string;
  timeframe?: Timeframe;
}
