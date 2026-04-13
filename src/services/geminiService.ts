import { GoogleGenAI, Type } from "@google/genai";
import { SignalResponse } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateSignal(pair: string): Promise<SignalResponse> {
  const prompt = `You are "Leader Pro Bot", a professional binary options OTC signal generator.
Generate a high-probability 5-minute trading signal for the currency pair: ${pair}.

Trading Rules:
- Market Type: Binary Options (OTC only)
- Timeframe: 5-minute (M5)
- Expiry time: exactly 5 minutes
- Confidence must be 85% or higher for a signal, otherwise return "NO TRADE".

Strategy Indicators:
1. Trend Detection: EMA 50 & EMA 200 crossover
2. Momentum: RSI (14)
3. Structure: Fractal + ZigZag
4. Support & Resistance zones

Analyze the current (simulated) OTC market conditions for ${pair} and provide a signal if all conditions align.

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
    return {
      botName: result.botName || "Leader Pro Bot",
      pair: result.pair || pair,
      signal: result.signal || "NO TRADE",
      confidence: result.confidence || 0,
      expiry: result.expiry || "5 minutes",
      reason: result.reason || "No valid setup detected.",
    };
  } catch (error) {
    console.error("Error generating signal:", error);
    return {
      botName: "Leader Pro Bot",
      pair: pair,
      signal: "NO TRADE",
      confidence: 0,
      expiry: "5 minutes",
      reason: "Error connecting to signal engine.",
    };
  }
}
