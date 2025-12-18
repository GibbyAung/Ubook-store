import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ERROR_MESSAGES = {
  NO_KEY: "The AI Librarian is resting right now. Please configure an API Key to wake them up!",
  NETWORK: "I'm having trouble connecting to the library archives. Please check your connection and try again.",
  SAFETY: "I couldn't generate a response for that query due to safety guidelines. Try asking something else!",
  GENERIC: "Something went wrong while browsing the AI shelves. I'll be back soon!"
};

export const getBookRecommendations = async (query: string): Promise<string> => {
  if (!process.env.API_KEY) return ERROR_MESSAGES.NO_KEY;

  try {
    const model = 'gemini-3-flash-preview';
    const systemInstruction = `
      You are an expert librarian at "U Book Store".
      Your tone is helpful, sophisticated, and concise.
      Recommend 3 books based on the user's query.
      Keep the response short (under 100 words).
      Format the response as a friendly HTML string (using <br> for breaks and <strong> for emphasis) but do not include markdown code blocks.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
        maxOutputTokens: 250,
        thinkingConfig: { thinkingBudget: 100 },
      }
    });

    if (!response.text) {
        return ERROR_MESSAGES.SAFETY;
    }

    return response.text;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error.message?.includes('network') || error.status === 0) return ERROR_MESSAGES.NETWORK;
    return ERROR_MESSAGES.GENERIC;
  }
};

export const getPersonalizedRecommendations = async (userHistory: string[]): Promise<string> => {
  if (!process.env.API_KEY) return "";
  if (userHistory.length === 0) return "";

  try {
    const model = 'gemini-3-flash-preview';
    const systemInstruction = `
      You are a personal literary concierge for "U Book Store".
      Analyze the user's taste based on history: ${userHistory.join(', ')}.
      Recommend 3 NEW books. Tone: warm, insightful.
      Format: <p>Based on your interest, here are my picks:</p><ul><li><strong>Title</strong> by Author - Reason.</li></ul>
      Max 150 words. Use HTML tags.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: "What should I read next?",
      config: {
        systemInstruction,
        maxOutputTokens: 300,
        thinkingConfig: { thinkingBudget: 150 },
      }
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini Personalized Error:", error);
    return "";
  }
};

export const generateBookCoverImage = async (title: string, category: string): Promise<string | null> => {
  if (!process.env.API_KEY) return null;

  try {
    const model = 'gemini-2.5-flash-image';
    const prompt = `Minimalistic book cover for "${title}" (${category}). High quality, clean. No text.`;

    const response = await ai.models.generateContent({
      model,
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: "3:4" } }
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
           return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    return null;
  }
};