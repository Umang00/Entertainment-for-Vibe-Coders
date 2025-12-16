
# Waiting Room ⏳

**The Ultimate Developer Distraction Tool**

> "The code is compiling. The AI is hallucinating. Stop pretending to work and kill some time."

Waiting Room is a React-based web application designed specifically for developers. It provides a suite of high-quality, AI-powered mini-games and distractions to fill the void during long builds, deployments, or `npm install` sessions.

## 🎮 Features

### 1. **Whack-A-Bug**
A fast-paced arcade game where you smash bugs (Syntax, Logic, and Runtime errors) before they crash production.
*   **Tech:** Canvas-free DOM animation using `requestAnimationFrame`.
*   **Audio:** Procedurally generated sound effects.

### 2. **Roast Master API**
Submit a topic (e.g., "My Code", "Java", "Recruiters") and get absolutely destroyed by an AI trained to sound like a cynical senior engineer.
*   **Model:** `gemini-2.5-flash` with high temperature for maximum sass.

### 3. **Startup Roulette**
Generates "Blue Ocean" startup ideas that are unique, edgy, and slightly unhinged.
*   **Output:** Returns structured JSON containing Name, Hook ("X for Y"), Pitch, and Valuation.

### 4. **Geek Trivia**
Test your knowledge on Sci-Fi, Video Games, and Tech Culture.
*   **System:** Tracks streaks and creates questions dynamically so you never run out.

### 5. **The Void**
Stare into the abyss. Receive random, dark, funny, or existential text transmissions from the ether.
*   **Visuals:** Typewriter effects and ambient animations.

### 6. **Zen Mode**
A guided breathing exercise to reset your mental stack.
*   **Audio:** Features high-quality Text-to-Speech (`gemini-2.5-flash-preview-tts`) for instructions ("Breathe In", "Hold"), mixed with a procedurally generated binaural drone.

### 🛑 Boss Mode
**Press `ESC` anywhere.**
Instantly overlays a fake terminal compiling "mission-critical" C++ code to fool your manager walking past your desk.

---

## 🛠️ Tech Stack

*   **Frontend:** React 19, TypeScript
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React
*   **AI/LLM:** Google Gemini API (`@google/genai` SDK)
    *   Models used: `gemini-2.5-flash`, `gemini-2.5-flash-preview-tts`
*   **Audio:** Web Audio API (No external sound files; all audio is synthesized in real-time or streamed via AI).

---

## 🚀 Setup & Installation

1.  **Clone the repository**
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Environment Variables:**
    The app requires a Google Gemini API Key.
    *   If running locally/Node: Create a `.env` file and add `API_KEY=your_key_here`.
    *   If using Vite: `VITE_API_KEY=your_key_here`.
    
    *Note: The current codebase uses `process.env.API_KEY` which is standard for the Project IDX / AI Studio environment.*

4.  **Run the app:**
    ```bash
    npm start
    ```

---

## 🛡️ License
MIT License. Feel free to fork, modify, and distribute.
