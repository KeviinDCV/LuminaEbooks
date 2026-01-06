import { GoogleGenAI, Type, Schema } from "@google/genai";
import { EbookConfig, EbookData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const EbookSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "The title of the ebook" },
    author: { type: Type.STRING, description: "The name of the generated author (or AI)" },
    description: { type: Type.STRING, description: "A short summary of the ebook" },
    chapters: {
      type: Type.ARRAY,
      description: "List of chapters representing the pages of the ebook",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Chapter title" },
          content: { type: Type.STRING, description: "Full text content of the chapter, formatted with paragraphs." }
        },
        required: ["title", "content"]
      }
    }
  },
  required: ["title", "author", "description", "chapters"]
};

export const generateEbook = async (config: EbookConfig): Promise<EbookData> => {
  const prompt = `
    Genera un ebook profesional en formato JSON.
    
    Tema: ${config.topic}
    Cantidad de capítulos (paginas): ${config.pageCount}
    Tono: ${config.tone}
    Idioma: ${config.language} (El contenido debe estar en este idioma).

    El contenido debe ser de alta calidad, bien estructurado y detallado. 
    Cada capítulo debe tener suficiente texto para llenar una página de lectura.
    Evita texto de relleno, enfócate en valor real.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: EbookSchema,
        systemInstruction: "Eres un autor experto y editor profesional de libros digitales. Tu objetivo es crear contenido educativo y atractivo."
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text generated");
    
    return JSON.parse(text) as EbookData;
  } catch (error) {
    console.error("Error generating ebook:", error);
    throw error;
  }
};