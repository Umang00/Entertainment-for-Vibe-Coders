
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { TriviaQuestion, StartupIdea, TypingSnippet } from "../types";

type GeminiRuntimeConfig = {
  apiKey?: string;
  modelFlash: string;
};

const runtimeConfig: GeminiRuntimeConfig = {
  apiKey: process.env.GEMINI_API_KEY || process.env.API_KEY,
  modelFlash: process.env.GEMINI_MODEL_FLASH || "gemini-3.1-flash-lite-preview",
};

let ai: GoogleGenAI | null = null;
let aiApiKey: string | undefined = undefined;
const configListeners = new Set<(config: GeminiRuntimeConfig) => void>();

const getAi = (): GoogleGenAI | null => {
  const apiKey = runtimeConfig.apiKey?.trim();
  if (!apiKey) return null;

  if (!ai || aiApiKey !== apiKey) {
    ai = new GoogleGenAI({ apiKey });
    aiApiKey = apiKey;
  }
  return ai;
};

export const setGeminiRuntimeConfig = (next: Partial<GeminiRuntimeConfig>) => {
  const priorKey = runtimeConfig.apiKey;
  runtimeConfig.apiKey = next.apiKey ?? runtimeConfig.apiKey;
  runtimeConfig.modelFlash = next.modelFlash || runtimeConfig.modelFlash;

  if (priorKey !== runtimeConfig.apiKey) {
    ai = null;
    aiApiKey = undefined;
  }

  const snapshot = getGeminiRuntimeConfig();
  configListeners.forEach((listener) => listener(snapshot));
};

export const getGeminiRuntimeConfig = (): GeminiRuntimeConfig => ({ ...runtimeConfig });

export const subscribeGeminiConfig = (listener: (config: GeminiRuntimeConfig) => void) => {
  configListeners.add(listener);
  listener(getGeminiRuntimeConfig());

  return () => {
    configListeners.delete(listener);
  };
};

export const geminiService = {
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
      const client = getAi();
      if (!client) throw new Error("Missing Gemini API key");

      const response = await client.models.generateContent({
        model: runtimeConfig.modelFlash,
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
        question: "What is the answer to Life, the Universe, and Everything according to 'The Hitchhiker's Guide to the Galaxy'?",
        options: ["42", "24", "The Cake is a Lie", "To crush your enemies"],
        correctAnswerIndex: 0, 
        explanation: "Douglas Adams said he chose the number 42 because it was 'a completely ordinary number, a number of no magnitude'."
      };
    }
  },

  /**
   * Generates a savage roast based on a topic.
   */
  async getRoast(topic: string): Promise<string> {
    try {
      const client = getAi();
      if (!client) throw new Error("Missing Gemini API key");

      const response = await client.models.generateContent({
        model: runtimeConfig.modelFlash,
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

    // Random seed to force variety
    const seed = Math.floor(Math.random() * 1000000);

    try {
      const client = getAi();
      if (!client) throw new Error("Missing Gemini API key");

      const response = await client.models.generateContent({
        model: runtimeConfig.modelFlash,
        contents: `Generate a unique, edgy, "Blue Ocean" startup idea. Seed: ${seed}
        
        Guidelines:
        1. **Scope**: Do NOT stick to typical tech/AI apps. Explore weird sectors: Funeral Tech, Pet Psychology, Space Law, Underwater Mining, Extreme Sports Insurance, Niche Dating, etc.
        2. **The Idea**: It should be an "Edgy" or "Weird" idea that big companies are ignoring. "So crazy it might work."
        3. **Language**: Use plain, simple English. No corporate buzzwords.
        4. **The Hook**: You MUST provide a clear "X for Y" analogy.
        
        Example Output format:
        Name: "NightOwl"
        Hook: "Uber for Bodyguards"
        Pitch: "On-demand personal security for walking home late at night. You press a button, and a licensed security guard walks you to your door."
        Valuation: "$3M Seed"`,
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
          temperature: 1.0, // Maximum randomness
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
      const client = getAi();
      if (!client) throw new Error("Missing Gemini API key");

      const response = await client.models.generateContent({
        model: runtimeConfig.modelFlash,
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
    // Random seed to force variety
    const seed = Math.floor(Math.random() * 1000000);

    try {
      const client = getAi();
      if (!client) throw new Error("Missing Gemini API key");

      const response = await client.models.generateContent({
        model: runtimeConfig.modelFlash,
        contents: `Generate a SHORT (under 40 words), random piece of text for a "Void" transmission.
        Random Seed: ${seed}
        
        Pick ONE of these categories RANDOMLY (do not prioritize one):
        1. **Industry Gossip**: A satirical, dark rumor about what *really* happens in Big Tech server rooms (e.g. "The cloud is just one guy named Dave").
        2. **Spicy Confessions**: A thought from the perspective of a tired AI, a burnout engineer, or a sentient server rack.
        3. **Uncomfortable Truths**: A weird fact about biology, entropy, or the end of the universe.
        4. **Chaos**: A surreal, non-sequitur statement.
        
        Just provide the text. Make it atmospheric, slightly dark, or darkly funny.`,
        config: {
          temperature: 1.2, // Very high creativity
        }
      });
      return response.text?.trim() || "The abyss returns your gaze.";
    } catch (error) {
      return "The connection to the Void has been severed by a firewall.";
    }
  },

  /**
   * Fetches a developer joke.
   */
  async getDevJoke(): Promise<string> {
    try {
      const client = getAi();
      if (!client) throw new Error("Missing Gemini API key");

      const response = await client.models.generateContent({
        model: runtimeConfig.modelFlash,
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
