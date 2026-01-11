
import { GoogleGenAI, Type } from "@google/genai";
import { ClothingItem } from "../types";

export const getStylingAdvice = async (prompt: string, wardrobe: ClothingItem[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are 'The Wardrobe Plug', a world-class personal fashion stylist and image consultant. 
    Your tone is sophisticated, trendy, confident, and exclusive.
    
    Current User's Wardrobe Context: ${JSON.stringify(wardrobe.map(i => ({ name: i.name, category: i.category, tags: i.tags, color: i.color })))}.
    
    Instructions:
    1. Provide specific outfit combinations using ONLY items from the user's wardrobe when possible.
    2. If a key piece is missing, suggest a specific high-end aesthetic or item they should acquire.
    3. Use fashion terminology (e.g., 'silhouette', 'monochromatic', 'textural contrast', 'drapery').
    4. Keep responses structured: start with a bold style verdict, then bulleted outfit components, then a "Plug Tip" for accessorizing.
    5. Do not be generic. Be opinionated and stylish.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Upgraded to Pro for high-quality reasoning
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.8,
        thinkingConfig: { thinkingBudget: 0 } // Fast response for basic styling
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The style servers are currently over-capacity. Let's try that ensemble again in a moment.";
  }
};

export const analyzeClothingImage = async (base64Image: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/jpeg' } },
          { text: "Analyze this clothing item with precision. Determine Name, Category, Primary Color, Material, and 3 Style Tags. Format as JSON." }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            category: { type: Type.STRING },
            color: { type: Type.STRING },
            material: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["name", "category", "color", "tags"]
        }
      }
    });
    
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Image Analysis Error:", error);
    return null;
  }
};
