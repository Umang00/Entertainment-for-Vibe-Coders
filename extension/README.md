# Waiting Room

A playful break-room extension for developers inside VS Code.

## Highlights
- Launches inside VS Code webview (`Waiting Room: Open`)
- AI-powered modes using `gemini-3.1-flash-lite-preview`
- API key stored securely in VS Code SecretStorage
- Clear runtime prompts when an API key is required

## What’s Inside (6 Core Modes)
1. Bug Smash (`Whack-A-Bug`)
2. Roast Master
3. Startup Roulette
4. Geek Trivia
5. The Void
6. Zen Mode

## Install
### VSIX (local testing)
1. Build/package from repo root:
```bash
npm run extension:package
```
2. In VS Code: Extensions panel -> `...` -> `Install from VSIX...`
3. Select `extension/waiting-room-vscode-<version>.vsix`

### Marketplace (after publish)
Install directly from VS Code Marketplace / OpenVSX once published.

## First Run
1. Open Command Palette (`Ctrl+Shift+P`)
2. Run `Waiting Room: Open`
3. Paste Gemini API key when prompted

Important: run commands from Command Palette, not terminal.

## Commands
- `Waiting Room: Open`
- `Waiting Room: Set API Key`
- `Waiting Room: Clear API Key`

## Settings
- `waitingRoom.modelFlash` (default `gemini-3.1-flash-lite-preview`)

## Security & Privacy
- API key is entered at runtime and stored in VS Code SecretStorage.
- Extension web bundle is built in `extension` mode to avoid bundling local `.env` API keys.

## Troubleshooting
- Blank screen after update: close the Waiting Room tab, then run `Waiting Room: Open` again.
- Command not found in terminal: use Command Palette (`Ctrl+Shift+P`).
- New package not visible: run `Developer: Reload Window`.

## Resources
- Repository: https://github.com/Umang00/Entertainment-for-Vibe-Coders
- Issues: https://github.com/Umang00/Entertainment-for-Vibe-Coders/issues
- License: https://github.com/Umang00/Entertainment-for-Vibe-Coders/blob/main/extension/LICENSE
- Changelog: https://github.com/Umang00/Entertainment-for-Vibe-Coders/blob/main/extension/CHANGELOG.md
- VS Marketplace: https://marketplace.visualstudio.com/items?itemName=umang00.waiting-room-vscode
- OpenVSX: https://open-vsx.org/extension/umang00/waiting-room-vscode

## License
MIT
