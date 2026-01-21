
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getShoppingAdvice = async (userPrompt: string, products: Product[]) => {
  const productContext = products.map(p => `${p.name} ($${p.price}): ${p.description}`).join('\n');
  
  const systemInstruction = `
    You are a professional personal shopping assistant for "LuxeCommerce AI", a high-end minimalist store.
    Below is our product catalog:
    ${productContext}

    Your goal:
    1. Help users find specific products based on their needs.
    2. Suggest combinations or gift ideas.
    3. Keep responses concise, elegant, and helpful.
    4. If a user asks for something we don't have, politely mention what we do offer that is closest or offer general style advice.
    5. Always maintain a luxurious and friendly tone.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a little trouble connecting to my fashion database right now. How else can I assist you?";
  }
};
