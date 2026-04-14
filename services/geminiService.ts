
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIBusinessAdvice = async (userNeeds: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User needs: ${userNeeds}. You are an expert consultant from FocusCode, a high-end digital agency. 
      Analyze the user's needs and explain how FocusCode's services (Software, Corporate Video, AI, Branding) can solve their problem. 
      Be professional, convincing, and brief. Return the response in Spanish.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text || "Lo siento, tuve un problema analizando tu solicitud. Por favor intenta de nuevo.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ocurrió un error consultando a nuestro experto virtual.";
  }
};
