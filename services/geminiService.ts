import { GoogleGenAI, Type } from "@google/genai";
import { MapGroundingResult } from "../types";

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_FLASH = 'gemini-2.5-flash';

export const generateCode = async (prompt: string, language: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: `You are an expert ${language} developer. Generate code for the following request. Provide ONLY the code block without markdown backticks or explanations unless strictly necessary for context.\n\nRequest: ${prompt}`,
    });
    return response.text || '// No code generated.';
  } catch (error) {
    console.error("Code Gen Error:", error);
    throw error;
  }
};

export const analyzeBackendCode = async (code: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: `Analyze the following backend code for security vulnerabilities, performance bottlenecks, and code quality issues. format the output in Markdown.\n\nCode:\n${code}`,
    });
    return response.text || 'No analysis available.';
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
};

export const generateTaskAssignment = async (projectBrief: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: `You are a Lead Designer Project Manager. Based on the following brief, break it down into actionable tasks for a design team (UI, UX, Research). Format as a neat list.\n\nBrief: ${projectBrief}`,
    });
    return response.text || 'No tasks generated.';
  } catch (error) {
    console.error("Task Gen Error:", error);
    throw error;
  }
};

export const generateHRTemplate = async (type: string, details: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: `Draft a professional HR document. Type: ${type}. details: ${details}. Keep it formal and standard.`,
    });
    return response.text || 'No template generated.';
  } catch (error) {
    console.error("HR Gen Error:", error);
    throw error;
  }
};

export const generateInvoiceData = async (rawInput: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: `Extract invoice data from this unstructured text and format it into a JSON structure with fields: clientName, invoiceNumber, date, items (array of desc, amount), and total. \n\nText: ${rawInput}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            clientName: { type: Type.STRING },
            invoiceNumber: { type: Type.STRING },
            date: { type: Type.STRING },
            total: { type: Type.NUMBER },
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  description: { type: Type.STRING },
                  amount: { type: Type.NUMBER }
                }
              }
            }
          }
        }
      }
    });
    return response.text || '{}';
  } catch (error) {
    console.error("Invoice Gen Error:", error);
    throw error;
  }
};

export const queryRoutyMaps = async (query: string): Promise<{ text: string, maps: MapGroundingResult[] }> => {
  try {
    // Basic geolocation simulation - normally would use navigator.geolocation
    const toolConfig = {
      retrievalConfig: {
        latLng: {
          latitude: 40.7128, // Defaulting to NYC for demo purposes if no browser geo
          longitude: -74.0060
        }
      }
    };

    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: query,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: toolConfig
      }
    });

    const text = response.text || "No results found.";
    
    // Extract map grounding chunks
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const maps: MapGroundingResult[] = [];

    chunks.forEach((chunk: any) => {
      if (chunk.web?.uri) {
         // Fallback if web chunks are mixed in, though we requested maps
      }
      // The API returns grounding metadata. We look for specific map data if available structure permits.
      // Based on documentation, the structure is usually within the chunks.
      // For this implementation, we will try to extract relevant links if the model returns them in metadata
      // The provided documentation says: groundingChunks.maps.uri
      
      // Note: The GenAI SDK structure for maps chunks:
      // chunk might look like { source: { title: string, uri: string } } 
      // or specifically for maps: { maps: { uri: string, title: string, ... } }
      
      if (chunk.maps) {
          maps.push({
            title: chunk.maps.title || 'Location',
            uri: chunk.maps.uri,
            address: chunk.maps.address // Hypothetical field, largely depends on response
          });
      }
    });

    return { text, maps };

  } catch (error) {
    console.error("Maps Error:", error);
    return { text: "Error querying maps. Please try again.", maps: [] };
  }
};
