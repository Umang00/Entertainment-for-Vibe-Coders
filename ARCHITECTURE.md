# Architecture & Logic Guide

## Folder structure
- `App.tsx`: route/view switching + boss mode overlay
- `types.ts`: app interfaces
- `components/`: mini-game views
- `services/geminiService.ts`: Gemini text generation calls and model routing
- `services/audioService.ts`: procedural audio + browser speech for Zen guidance
- `services/hostBridge.ts`: VS Code webview message bridge
- `extension/`: VS Code extension host package

## Gemini service
`geminiService.ts` owns Gemini text-generation calls and runtime config.

Runtime config sources:
1. Local web env (`GEMINI_*`)
2. Optional extension message (`APP_CONFIG`) from host bridge

Model:
- `gemini-3.1-flash-lite-preview`

Feature mapping:
- Trivia
- Startup
- Roast
- Typing snippets
- The Void
- Dev jokes

If API key is absent, service methods return safe fallback content where available.

## Audio service
- Uses Web Audio API for procedural SFX
- Zen guidance uses browser speech synthesis

## VS Code extension architecture
- `extension/src/extension.ts` creates webview panel
- Reads/stores API key in VS Code SecretStorage
- Sends runtime config to webview via `postMessage`
- Web app receives config in `services/hostBridge.ts`

## Persistence
- Browser localStorage:
  - `ct_muted`
  - `whackabug_highscore`
- VS Code SecretStorage:
  - `waitingRoom.apiKey`
