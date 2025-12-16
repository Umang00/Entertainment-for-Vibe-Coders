
# 🏗️ Architecture & Logic Guide

This document explains the internal workings of **Waiting Room**. Use this as a reference if you return to the project after a long break.

## 📂 Folder Structure

*   **`App.tsx`**: The entry point. Handles the global layout, the `Boss Mode` overlay (via Z-Index manipulation), and the `View` state switching.
*   **`types.ts`**: Contains all TypeScript interfaces (Enums for Views, Shapes for AI responses). **Always update this first** if changing data models.
*   **`components/`**: Individual game views. Each component is self-contained.
*   **`services/`**: The brain of the application. Business logic resides here.

---

## 🧠 Service Layer (The Brains)

We separate UI from Logic using two main singleton services.

### 1. `geminiService.ts`
Handles all interactions with Google's Gemini API.

*   **Initialization:** Instantiates `GoogleGenAI` with `process.env.API_KEY`.
*   **Structured Output:** We heavily use `responseSchema` and `responseMimeType: "application/json"`.
    *   *Why?* This forces the AI to return valid JSON (like for Trivia questions or Startup ideas), preventing parsing errors.
*   **Models Used:**
    *   `gemini-2.5-flash`: Used for Trivia, Roast, Startup, and Code Snippets. It is fast and cheap.
    *   `gemini-2.5-flash-preview-tts`: Used specifically for **Zen Mode** to generate the voice audio.
*   **Error Handling:** Every API call is wrapped in `try/catch`. If the API fails (offline or rate limit), we return **static fallback content** (hardcoded jokes/ideas) so the app never crashes.

### 2. `audioService.ts`
Handles all sound. **We do not use MP3/WAV files.**

*   **Web Audio API:** We use the browser's native `AudioContext`.
*   **Procedural Sound:** Sounds like "Bug Splat", "Roast Burn", and "Timer Tick" are generated mathematically using Oscillators (Sine, Square, Sawtooth waves) and Gain Nodes (volume envelopes).
    *   *Benefit:* Zero load time, tiny bundle size.
*   **Zen Mode Audio (Hybrid Approach):**
    *   **The Drone:** A continuous low-frequency sine wave oscillator creates the background hum.
    *   **The Voice:** We fetch the voice ("Breathe in") from Gemini TTS as raw PCM data.
    *   **Decoding:** We manually decode the PCM Base64 string into an `AudioBuffer` and cache it in a `Map`. This ensures the network call happens only once; subsequent breaths play instantly from memory.

---

## 🕹️ Game Logic Deep Dives

### Whack-A-Bug (`WhackABug.tsx`)
*   **Loop:** Uses `requestAnimationFrame` for the game loop. It is more performant than `setInterval` for animations.
*   **Difficulty:** A `DIFFICULTY_CONFIG` object controls spawn rates (`interval`), game duration, and score multipliers.
*   **State:**
    *   `bugs`: Array of active bugs.
    *   `bugsRef`: A `useRef` mirror of the state. *Why?* The `setInterval` closure for the game timer cannot see updated React state. We read from `bugsRef.current` when the game ends to calculate penalties.

### Zen Mode (`ZenMode.tsx`)
*   **State Machine:** Cycles through `'Inhale' (4s) -> 'Hold' (4s) -> 'Exhale' (4s)`.
*   **Synchronization:** The text on screen triggers the `audioService.playZenVoice()`.
*   **Cleanup:** The `useEffect` return function ensures oscillators are stopped if the user navigates away abruptly.

### Boss Mode (`App.tsx`)
*   **Implementation:** It is not a separate route. It is a conditional render at the root level.
*   **Trigger:** Global `window.addEventListener('keydown')` listening for `Escape`.
*   **Visuals:** A list of strings mimicking a build log. A `setInterval` adds a random line from a predefined array every 800ms. An automated scroll keeps the "terminal" at the bottom.

---

## 💾 Data Persistence
We use `localStorage` for lightweight persistence:
1.  `ct_muted`: Remembers if the user muted the sound globally.
2.  `whackabug_highscore`: Stores the user's best score.

## 🔑 API Keys
*   Currently using `process.env.API_KEY`.
*   If converting to an extension, this logic **must** change to read from User Settings (see `EXTENSION_GUIDE.md`).
