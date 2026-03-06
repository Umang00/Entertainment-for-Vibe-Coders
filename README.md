<div align="center">
  <img src="extension/images/icon.png" width="128" alt="Waiting Room Icon">
  <h1>Waiting Room</h1>
  <p><b>An AI-powered developer break room right inside your editor.</b></p>

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Visual Studio Marketplace Installs](https://img.shields.io/visual-studio-marketplace/i/umang00.waiting-room-vscode?label=VS%20Code%20Installs)](https://marketplace.visualstudio.com/items?itemName=umang00.waiting-room-vscode)

</div>

<br/>

**Waiting Room** is a zero-friction extension built to give developers quick, entertaining micro-breaks while waiting for builds to compile, pipelines to run, or AI agents to finish their tasks.

It runs locally as a web app or directly within VS Code and Cursor!

## ✨ Features & Modes

Powered entirely by the fast and cost-effective **Gemini 3.1 Flash Preview** model, the Waiting Room offers 6 core experiences:

1. **Bug Smash**: A fast-paced whack-a-mole style game against software bugs.
2. **Roast Master**: Submit your latest commit message or code snippet and let the AI brutally roast your skills.
3. **Startup Roulette**: Spin the wheel to generate absurd, AI-concocted startup ideas.
4. **Geek Trivia**: Test your knowledge with dynamically generated trivia questions about programming history, sci-fi, and tech hardware.
5. **The Void**: Need to vent about a broken production deployment? Scream into the void. The void listens.
6. **Zen Mode**: A relaxing, ambient visualizer with breathing exercises to help you de-stress after a long debugging session.

_Note: In recent updates, we have migrated entirely away from Gemini TTS and Gemini Pro models to ensure the extension remains incredibly fast and entirely free/low-cost to run using standard Flash API keys._

---

## 🚀 Getting Started

### Using the VS Code / Cursor Extension (Recommended)

You can download the extension directly from the [Open VSX Registry](https://open-vsx.org/extension/umang00/waiting-room-vscode) or the VS Code Marketplace.

1. Install the extension.
2. Open the **Command Palette** (`Ctrl+Shift+P` or `Cmd+Shift+P` on Mac).
3. Run: `Waiting Room: Set API Key` and paste your Google Gemini API key.
4. Run: `Waiting Room: Open` to launch the break room in a side panel!

_(To clear your key at any time, run `Waiting Room: Clear API Key`)_

### Running Locally (Web App)

If you'd like to run the Waiting Room independently in your browser, perform the following:

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Create your local environment file:
   ```bash
   cp .env.example .env
   ```
3. Open the `.env` file and add your Gemini API Key:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

---

## 🔑 Your API Key & Privacy

Your privacy and security are our top priorities.

- **BYOK (Bring Your Own Key)**: We do not bundle API keys. You must provide your own Gemini API key.
- **Local Storage Only**: Your API key is stored securely in your local editor's secrets management system (via VS Code SecretStorage) or your local `.env` file. It is **never** transmitted to any external servers other than directly to Google's Gemini API endpoints.
- **Free Tier Friendly**: Because we strictly utilize the `gemini-3.1-flash-lite-preview` model, this extension is heavily optimized for speed and cost. You can easily use Google's free API tier (up to 15 RPM) to power your entire experience! _However, for power users, attaching a paid tier key is recommended to prevent any rate-limiting during rapid trivia or roasting sessions._

---

## 🤝 Contributing

We love community contributions! Whether it's adding a new game, tweaking the UI, or improving the AI prompts, your help is welcome.

1. **Fork the repository**
2. **Create a feature branch:** `git checkout -b feature/my-new-game`
3. **Commit your changes:** `git commit -m 'Add new retro snake game'`
4. **Push to the branch:** `git push origin feature/my-new-game`
5. **Open a Pull Request**!

If you encounter any bugs or have feature requests, please [open an issue](https://github.com/Umang00/Entertainment-for-Vibe-Coders/issues).

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
