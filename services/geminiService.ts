import { GoogleGenAI, Type } from "@google/genai";
import { VideoInsight } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateVideoInsights = async (videoTitle: string, description: string): Promise<VideoInsight | null> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning mock data.");
    return {
        summary: "API anahtarı bulunamadı, bu bir örnek özettir. Video hakkında detaylı bilgi burada yer alacak.",
        tags: ["Örnek", "Demo", "Offline"],
        sentiment: "Nötr"
    };
  }

  try {
    const prompt = `
      Aşağıdaki video başlığı ve açıklaması için kısa, ilgi çekici bir Türkçe özet (maksimum 2 cümle), 
      ilgili 3 adet etiket (hashtag olmadan) ve genel duygu durumunu (Pozitif/Eğitici/Eğlenceli vb.) json formatında ver.
      
      Başlık: ${videoTitle}
      Açıklama: ${description}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            sentiment: { type: Type.STRING }
          },
          required: ["summary", "tags", "sentiment"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as VideoInsight;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};