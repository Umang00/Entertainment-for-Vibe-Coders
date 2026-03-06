# Extension Guide

## 1) Build and package
Run from repository root:
```bash
npm install
npm --prefix extension install
npm run extension:package
```

Output:
- `extension/waiting-room-vscode-<version>.vsix`

## 2) Install locally
In VS Code:
1. Open Extensions panel
2. `...` -> `Install from VSIX...`
3. Select the generated `.vsix`

## 3) Use the extension
Open Command Palette (`Ctrl+Shift+P`) and run:
- `Waiting Room: Open`
- `Waiting Room: Set API Key`
- `Waiting Room: Clear API Key`

Important: these are VS Code commands, not terminal commands.

## 4) API key model
- User enters key at runtime.
- Key is stored in VS Code SecretStorage.
- Bundle build is configured to avoid embedding local `.env` API keys.

## 5) Model settings
- `waitingRoom.modelFlash` (default `gemini-3.1-flash-lite-preview`)

## 6) Publish to VS Code Marketplace
1. Set real values in `extension/package.json`:
- `publisher`
- `version`
2. Create Azure DevOps PAT (Marketplace scope).
3. Login:
```bash
npx @vscode/vsce login <publisher-id>
```
4. Publish:
```bash
npx @vscode/vsce publish
```

## 7) Publish to OpenVSX
1. Create OpenVSX namespace matching your publisher.
2. Create OpenVSX access token.
3. Publish packaged extension:
```bash
npx ovsx publish extension/waiting-room-vscode-<version>.vsix -p <OPENVSX_TOKEN>
```
