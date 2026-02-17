import { GoogleGenAI } from "@google/genai";
import { Film } from "../types";

const API_KEY = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
}

export const enhanceFilmContent = async (film: Film): Promise<Partial<Film>> => {
  if (!ai) {
    // Return empty if no API key is set, effectively falling back to static content
    return {};
  }

  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      Write a short, intense, cinematic "fun fact" or technical insight (max 25 words) about the flight scene "${film.title}" from the movie "${film.movie}".
      Focus on the filmmaking technique, stunt work, or visual impact.
      Do not use markdown. Just plain text.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    const generatedFact = response.text?.trim();

    return {
      generatedFact
    };
  } catch (error) {
    console.warn("Gemini API call failed, using fallback.", error);
    return {};
  }
};
