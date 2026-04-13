import { GoogleGenAI, Type } from "@google/genai";
import { SignalResponse, Timeframe } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateSignal(pair: string, timeframe: Timeframe = "M5"): Promise<SignalResponse> {
  const expiryTime = timeframe === "M1" ? "1 minute" : "5 minutes";
  
  const prompt = `You are "Leader Pro Bot", a professional binary options OTC signal generator compatible with Quotex, Pocket Option, and Expert Option.
Generate a high-probability ${timeframe} trading signal for the currency pair: ${pair}.

Trading Rules:
- Market Type: Binary Options (OTC only)
- Timeframe: ${timeframe}
- Expiry time: exactly ${expiryTime}
- Confidence must be 90% or higher for a signal, otherwise return "NO TRADE".
- IMPORTANT: You must provide both "BUY" (CALL/UP) and "SELL" (PUT/DOWN) signals depending on market conditions. Do not be biased towards one direction.

Strategy Indicators:
1. Trend Detection: EMA 50 & EMA 200 crossover (BUY if EMA50 > EMA200, SELL if EMA50 < EMA200)
2. Momentum: RSI (14) (BUY if Oversold < 30, SELL if Overbought > 70)
3. Structure: Fractal + ZigZag (Confirm reversals or trend continuations)
4. Support & Resistance: Identify key rejection zones.

Analyze the current (simulated) OTC market conditions for ${pair} and provide a signal if all conditions align with at least 90% confidence.

Return the response in JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            botName: { type: Type.STRING },
            pair: { type: Type.STRING },
            signal: { type: Type.STRING, enum: ["BUY", "SELL", "NO TRADE"] },
            confidence: { type: Type.NUMBER },
            expiry: { type: Type.STRING },
            reason: { type: Type.STRING },
          },
          required: ["botName", "pair", "signal", "confidence", "expiry", "reason"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    
    // Enforce 90% confidence client-side as well
    const finalSignal = (result.confidence >= 90) ? result.signal : "NO TRADE";

    return {
      botName: result.botName || "Leader Pro Bot",
      pair: result.pair || pair,
      signal: finalSignal as "BUY" | "SELL" | "NO TRADE",
      confidence: result.confidence || 0,
      expiry: result.expiry || expiryTime,
      reason: result.reason || "No valid setup detected.",
      timeframe: timeframe,
    };
  } catch (error) {
    console.error("Error generating signal:", error);
    return {
      botName: "Leader Pro Bot",
      pair: pair,
      signal: "NO TRADE",
      confidence: 0,
      expiry: expiryTime,
      reason: "Error connecting to signal engine.",
      timeframe: timeframe,
    };
  }
}
