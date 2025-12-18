
import { GoogleGenAI, Type } from "@google/genai";
import { Segment } from "../types";

export const generateSuggestedWorkout = async (activityType: string): Promise<{ name: string; segments: Segment[] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Suggest a high-intensity interval training (HIIT) session for "${activityType}". 
    Create exactly 4 segments with names, duration (minutes and seconds), speed (km/h, between 1 and 20), and incline (%, between 0 and 15).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          segments: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                durationMin: { type: Type.INTEGER },
                durationSec: { type: Type.INTEGER },
                speed: { type: Type.NUMBER },
                incline: { type: Type.NUMBER }
              },
              required: ["name", "durationMin", "durationSec", "speed", "incline"]
            }
          }
        },
        required: ["name", "segments"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return {
      name: data.name,
      segments: data.segments.map((s: any, idx: number) => ({
        ...s,
        id: Math.random().toString(36).substr(2, 9)
      }))
    };
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw error;
  }
};
