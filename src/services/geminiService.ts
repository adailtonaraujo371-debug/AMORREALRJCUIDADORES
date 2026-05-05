import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getDailyWisdom() {
  try {
    const prompt = `Gere uma frase curta e inspiradora sobre cuidado, empatia, saúde na terceira idade ou recuperação pós-cirúrgica em português. 
    A frase deve ser acolhedora, profissional e profunda. Retorne apenas o texto da frase.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text?.trim() || "O amor é a força que transforma o ordinário em extraordinário.";
  } catch (error) {
    console.error("Error fetching daily wisdom:", error);
    return "O amor é a força que transforma o ordinário em extraordinário.";
  }
}
