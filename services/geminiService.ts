import { GoogleGenAI, Type } from "@google/genai";
import { ParsedReceipt } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeReceiptImage = async (base64Image: string): Promise<ParsedReceipt> => {
  try {
    const modelId = "gemini-3-pro-preview";

    const prompt = `
      Analyze this image of a receipt or invoice. 
      Extract the following information:
      - Merchant Name
      - Total Amount (as a number)
      - Date (in ISO format if possible, otherwise string)
      - A category guess (e.g., Dining, Groceries, Transport, Utilities, Shopping)
      - A short summary (max 10 words)

      Return the result as JSON.
    `;

    const response = await genAI.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/png", // Assuming PNG or JPEG, API is flexible usually
              data: base64Image
            }
          },
          {
            text: prompt
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            merchant: { type: Type.STRING },
            amount: { type: Type.NUMBER },
            date: { type: Type.STRING },
            categoryGuess: { type: Type.STRING },
            summary: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as ParsedReceipt;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
