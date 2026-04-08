import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getMarketAnalysis(query: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: "You are DEXTER AI, a professional trading assistant. Provide concise, data-driven market analysis, trade signals, or risk assessments. Use a technical yet approachable tone. Format your response with markdown.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to the market data right now. Please try again later.";
  }
}
