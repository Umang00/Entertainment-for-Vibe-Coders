import { GoogleGenAI, Type, Schema } from "@google/genai";
import { TriviaQuestion, StartupIdea, TypingSnippet } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const MODEL_NAME = 'gemini-2.5-flash';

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
        hook: { type: Type.STRING, description: "The 'Uber for X' or 'Airbnb for Y' analogy. Keep it short and punchy." },
        pitch: { type: Type.STRING, description: "Simple, easy-to-understand explanation of what it does. Avoid complex jargon." },
        valuation: { type: Type.STRING, description: "A realistic valuation (e.g., '$5M Seed')" }
      },
      required: ["name", "hook", "pitch", "valuation"]
    };

    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Generate a cool, useful startup idea specifically for developers or tech-savvy people. 
        
        Guidelines:
        1. **Simple Language**: Explain it simply. No heavy VC words like "synergy", "paradigm", or "ecosystem".
        2. **The Hook**: You MUST provide a relatable analogy (e.g., "Tinder for Co-founders", "Spotify for API Logs", "Discord for Introverts").
        3. **The Idea**: It should be something a developer would hear and say, "Actually, I would use that." It can be niche, fun, or slightly weird, but useful.
        
        Example Output format:
        Name: "GitGhost"
        Hook: "Snapchat for Code"
        Pitch: "You send a pull request, they review it, and then the code deletes itself after 24 hours. Perfect for sensitive experiments."
        Valuation: "$2M Pre-Seed"`,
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
        name: "RubberDuck.ai",
        hook: "Therapy for Programmers",
        pitch: "An AI voice assistant that just listens to you explain your bugs and occasionally says 'Interesting, tell me more' until you solve it yourself.",
        valuation: "$1M Bootstrapped"
      };
    }
  },

  /**
   * Fetches a code snippet for typing practice.
   */
  async getTypingSnippet(): Promise<TypingSnippet> {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        code: { type: Type.STRING, description: "A code snippet (5-8 lines)" },
        language: { type: Type.STRING, description: "Programming language name" }
      },
      required: ["code", "language"]
    };

    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: "Generate a short, clean code snippet (5-8 lines) for a typing speed test. Use languages like Python, TypeScript, Go, or Rust. Do not include markdown formatting or comments.",
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
          temperature: 0.5,
        }
      });

      const text = response.text;
      if (!text) throw new Error("No response");
      return JSON.parse(text) as TypingSnippet;
    } catch (error) {
      return {
        code: "const fib = (n) => {\n  if (n <= 1) return n;\n  return fib(n - 1) + fib(n - 2);\n};",
        language: "JavaScript"
      };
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