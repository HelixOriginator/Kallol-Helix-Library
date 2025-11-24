import { GoogleGenAI } from "@google/genai";
import { CONCEPTS } from "../data";

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai) {
    // In a real app, strict error handling for missing API key is needed.
    // For this demo, we assume process.env.API_KEY is available.
    if (process.env.API_KEY) {
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    } else {
        console.warn("API_KEY not found in environment.");
    }
  }
  return ai;
};

export const generateConceptInsight = async (query: string): Promise<string> => {
  const client = getAI();
  if (!client) return "Please configure your API Key to use the AI insight feature.";

  // Create a context string from the database
  const context = CONCEPTS.map(c => 
    `- ${c.term} (${c.fullName || ''}): ${c.description} [Category: ${c.category}]`
  ).join('\n');

  const systemInstruction = `You are an expert archivist and analyst of the works of Kallol Chakrabarti. 
  You have access to a database of his "Original Concepts".
  
  Database:
  ${context}
  
  Your goal is to explain these concepts, find connections between them, or answer specific questions based ONLY on this data.
  If a user asks about something not in the database, interpret it through the lens of these concepts if possible, or politely state it's outside the current archive.
  Keep answers concise, insightful, and academic yet accessible. Use Markdown formatting.`;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });
    
    return response.text || "No insight generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate insight at this time. Please check your API key or network connection.";
  }
};