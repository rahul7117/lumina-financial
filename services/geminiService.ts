import { GoogleGenAI } from "@google/genai";
import { StockData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeStock = async (ticker: string): Promise<StockData> => {
  const model = "gemini-2.5-flash"; // Using Flash for speed + search capabilities

  const prompt = `
  You are an expert elite financial analyst and investment advisor.
  
  TASK:
  Analyze the stock "${ticker}". 
  Use Google Search to find the most recent REAL-TIME data. 
  
  REQUIRED DATA POINTS TO SEARCH:
  1. Current Price, Percentage Change, Currency.
  2. Fundamentals: P/E Ratio, Market Cap, EPS, Dividend Yield, Revenue Growth, ROE.
  3. Technicals: RSI (14), MACD status, 50-day and 200-day Moving Averages, Support & Resistance levels.
  4. Recent News & Sentiment: Key headlines affecting the stock.
  
  OUTPUT FORMAT:
  You must return a valid JSON object wrapped in \`\`\`json\`\`\` code blocks.
  
  The JSON structure must exactly match this interface:
  {
    "ticker": "string (e.g., AAPL)",
    "companyName": "string",
    "price": "string (e.g., 150.25)",
    "changePercent": "string (e.g., +1.25%)",
    "currency": "string (e.g., USD, INR)",
    "lastUpdated": "string (Current Date)",
    "summary": "string (2 sentences max)",
    "fundamentals": {
      "peRatio": "string",
      "marketCap": "string",
      "eps": "string",
      "dividendYield": "string",
      "revenueGrowth": "string",
      "roe": "string"
    },
    "technicals": {
      "rsi": "string",
      "macd": "string",
      "trend": "Bullish" | "Bearish" | "Neutral",
      "support": "string",
      "resistance": "string",
      "fiftyDMA": "string",
      "twoHundredDMA": "string"
    },
    "aiAnalysis": {
      "rating": "Strong Buy" | "Buy" | "Hold" | "Avoid" | "Risky" | "Sell",
      "riskLevel": "Low" | "Medium" | "High" | "Extreme",
      "pros": ["string", "string", "string"],
      "cons": ["string", "string", "string"],
      "outlook": "string (Short vs Long term)",
      "investorType": "Beginner" | "Moderate" | "Aggressive",
      "confidenceScore": number (0-100)
    },
    "analysisText": "string (A rich markdown formatted detailed analysis explaining the verdict. Use headers like ## Fundamentals, ## Technicals, ## Verdict. Keep it professional, concise, and data-driven.)"
  }

  DISCLAIMER:
  Ensure the tone is objective. Do not hallucinate data. If exact real-time data is unavailable, use the most recent closing data.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType: "application/json" // Not allowed with Search tool, so we parse manually
      },
    });

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    // Extract JSON from the text
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```json([\s\S]*?)```/) || text.match(/({[\s\S]*})/);
    
    if (!jsonMatch) {
      console.error("Raw response:", text);
      throw new Error("Failed to parse AI response. Please try again.");
    }

    const jsonString = jsonMatch[1];
    const parsedData = JSON.parse(jsonString) as StockData;

    // Extract sources
    const sources = groundingChunks
      .map((chunk) => {
        if (chunk.web?.uri && chunk.web?.title) {
          return { uri: chunk.web.uri, title: chunk.web.title };
        }
        return null;
      })
      .filter((source): source is { uri: string; title: string } => source !== null);
    
    // Remove duplicates based on URI
    const uniqueSources = Array.from(
      new Map(sources.map((item) => [item.uri, item] as [string, { uri: string; title: string }])).values()
    );

    return {
      ...parsedData,
      sources: uniqueSources
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};