import { GoogleGenAI } from "@google/genai";
import { ThumbnailRequest } from "../types";

// Helper to convert File to Base64
const fileToGenerativePart = async (file: File): Promise<{ mimeType: string; data: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve({
        mimeType: file.type,
        data: base64Data,
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const generateThumbnailImage = async (request: ThumbnailRequest): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Natural Language Prompt Construction
  const prompt = `
    Generate a photorealistic, viral-style YouTube thumbnail (16:9 aspect ratio).
    
    VIDEO INFO:
    Title: "${request.title}"
    Context: "${request.description}"
    
    DESIGN DIRECTION:
    Style: "${request.visualStyle}"
    
    CRITICAL INSTRUCTIONS:
    1. Composition: Use the rule of thirds. Center the main subject or place them prominently on the right/left.
    2. Typography: If text is included, make it HUGE, BOLD, and legible. Maximum 3-4 words. Use high contrast colors (Yellow, White, Red).
    3. Emotion: The image must convey strong emotion (Shock, Joy, Mystery, Fear) relevant to the title.
    4. Lighting: Dramatic, studio-quality lighting. High contrast/saturation to stand out on a small screen.
    5. References: If a reference image is provided, use it as the main character or subject source but blend it into the new scene seamlessly.
    
    Do not add YouTube UI elements (like time bars or buttons). Just the artwork.
  `;

  const parts: any[] = [];
  
  if (request.referenceImage) {
    const imagePart = await fileToGenerativePart(request.referenceImage);
    parts.push({ inlineData: imagePart });
  }

  parts.push({ text: prompt });

  try {
    // Using gemini-2.5-flash-image per guidelines for general image tasks
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: parts,
      },
      config: {
        imageConfig: {
          aspectRatio: '16:9',
        },
      },
    });

    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      const content = candidates[0].content;
      if (content && content.parts) {
        for (const part of content.parts) {
          if (part.inlineData && part.inlineData.data) {
            return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
      }
    }

    throw new Error("No image generated in the response.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};