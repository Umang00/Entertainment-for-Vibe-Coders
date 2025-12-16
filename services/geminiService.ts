
import { GoogleGenAI, Type, Schema, Modality } from "@google/genai";
import { TriviaQuestion, StartupIdea, TypingSnippet } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const MODEL_NAME = 'gemini-2.5-flash';

export const geminiService = {
  /**
   * Fetches raw PCM audio for text-to-speech.
   * Uses gemini-2.5-flash-preview-tts with the 'Kore' voice (Female/Calm).
   */
  async getTTSAudio(text: string): Promise<string | undefined> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: {
            parts: [{ text }]
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' }
            }
          }
        }
      });
      return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    } catch (error) {
      console.error("TTS Fetch Error:", error);
      return undefined;
    }
  },

  /**
   * Fetches a Pop Culture / Geek Trivia question.
   */
  async getTriviaQuestion(): Promise<TriviaQuestion> {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING },
        options: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "4 possible answers"
        },
        correctAnswerIndex: { type: Type.INTEGER, description: "Index of the correct answer (0-3)" },
        explanation: { type: Type.STRING, description: "Short interesting fact about the answer" }
      },
      required: ["question", "options", "correctAnswerIndex", "explanation"]
    };

    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: "Generate a fun, entertaining trivia question about Sci-Fi movies, Video Games, Internet Memes, or broad Tech Culture. Do not ask dry Computer Science textbook questions. Make it engaging.",
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
          temperature: 0.9,
        }
      });

      const text = response.text;
      if (!text) throw new Error("No response from AI");
      return JSON.parse(text) as TriviaQuestion;
    } catch (error) {
      console.error("Trivia Fetch Error:", error);
      return {
        question: "In the movie 'The Matrix', what color is the pill that Neo takes to stay in Wonderland?",
        options: ["Red", "Blue", "Green", "Purple"],
        correctAnswerIndex: 1, // Actually Red wakes him up. Blue stays. "Take the blue pill... the story ends."
        explanation: "Taking the Blue Pill would have allowed Neo to wake up in his bed and believe whatever he wanted to believe."
      };
    }
  },

  /**
   * Generates a savage roast based on a topic.
   */
  async getRoast(topic: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Write a short, savage, witty, and funny roast about: "${topic}". Make it sound like a stand-up comedian or a cynical tech twitter user. Keep it under 280 characters.`,
        config: {
          temperature: 1.0,
        }
      });
      return response.text || "I can't even roast that, it's too sad.";
    } catch (error) {
      return "The roast compiler segfaulted. You got lucky.";
    }
  },

  /**
   * Generates a unique, edgy, or niche startup idea.
   */
  async getStartupIdea(): Promise<StartupIdea> {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        hook: { type: Type.STRING, description: "The 'X for Y' analogy. e.g., 'Uber for Bodyguards'. Keep it short." },
        pitch: { type: Type.STRING, description: "Simple, plain English explanation of the value. No jargon." },
        valuation: { type: Type.STRING, description: "A realistic valuation (e.g., '$5M Seed')" }
      },
      required: ["name", "hook", "pitch", "valuation"]
    };

    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Generate a unique, edgy, "Blue Ocean" startup idea. 
        
        Guidelines:
        1. **Scope**: Do NOT limit this to developer tools. It can be Consumer, B2B, Social, Health, or Lifestyle. 
        2. **The Idea**: It should be an "Edgy" or "Weird" idea that big companies are ignoring, but has a real market. Think "Unusual but makes sense".
        3. **Language**: Use plain, simple English. No corporate buzzwords like "synergy" or "paradigm".
        4. **The Hook**: You MUST provide a clear "X for Y" analogy (e.g., "Uber for private investigators", "Tinder for co-founders", "Airbnb for glamping").
        
        Example Output format:
        Name: "NightOwl"
        Hook: "Uber for Bodyguards"
        Pitch: "On-demand personal security for walking home late at night. You press a button, and a licensed security guard walks you to your door."
        Valuation: "$3M Seed"`,
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
          temperature: 0.95,
        }
      });

      const text = response.text;
      if (!text) throw new Error("No response");
      return JSON.parse(text) as StartupIdea;
    } catch (error) {
      return {
        name: "Rent-A-Grandma",
        hook: "Uber for Grandmas",
        pitch: "On-demand grandmas who come over to cook comfort food, knit you a sweater, and tell you that you're too thin. Pure wholesomeness service.",
        valuation: "$500k Bootstrapped"
      };
    }
  },

  /**
   * Generates a code snippet for typing practice.
   */
  async getTypingSnippet(): Promise<TypingSnippet> {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        language: { type: Type.STRING, description: "The programming language (e.g. TypeScript, Python, Rust)" },
        code: { type: Type.STRING, description: "A valid, idiomatic code snippet. 5-10 lines long. No comments." }
      },
      required: ["language", "code"]
    };

    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: "Generate a random, clean code snippet for a typing speed test. It should be real, compilable code. Avoid comments to keep it pure code.",
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
          temperature: 0.8,
        }
      });

      const text = response.text;
      if (!text) throw new Error("No response");
      return JSON.parse(text) as TypingSnippet;
    } catch (error) {
      console.error("Typing Snippet Fetch Error:", error);
      return {
        language: "TypeScript",
        code: "function add(a: number, b: number): number {\n  return a + b;\n}"
      };
    }
  },

  /**
   * Generates random weirdness for The Void.
   */
  async getVoidContent(): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Generate a SHORT (under 50 words), random piece of text. 
        
        Roll a virtual dice and pick ONE of these categories:
        1. A fake, spicy "Anonymous Developer Confession" (e.g., "I deleted the database and blamed AWS").
        2. A dark, funny conspiracy theory about technology or the universe.
        3. An "Existential Fact" that makes the user question reality.
        4. A "Glitch in the Simulation" observation.

        Do NOT label the category. Just provide the text. Make it weird, funny, or mind-blowing.`,
        config: {
          temperature: 1.2, // High creativity
        }
      });
      return response.text?.trim() || "The Void is silent today.";
    } catch (error) {
      return "404: Reality not found.";
    }
  },

  /**
   * Fetches a developer joke.
   */
  async getDevJoke(): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: "Tell me a funny, one-liner joke about software development, git, or programming languages.",
        config: {
          temperature: 1.0,
        }
      });
      return response.text?.trim() || "There are 10 types of people in the world: those who understand binary, and those who don't.";
    } catch (error) {
      return "There are 10 types of people in the world: those who understand binary, and those who don't.";
    }
  }
};
