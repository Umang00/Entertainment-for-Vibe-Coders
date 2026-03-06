# Changelog

## 0.1.4
- Switched all AI-powered modes to `gemini-3.1-flash-lite-preview`.
- Removed `modelPro` config from web runtime and extension settings.
- Updated web README and extension details to match final single-model behavior.

## 0.1.3
- Switched extension publisher identity to `umang00` for namespace verification alignment.
- Updated marketplace/OpenVSX resource links to `umang00.waiting-room-vscode`.
- Added extension icon asset and metadata wiring.

## 0.1.2
- Added marketplace-quality extension details with clearer install/run/resources/legal sections.
- Added repository/homepage/issues metadata and improved categories/keywords.
- Removed API key settings fallback; key now uses SecretStorage flow only.
- Clarified model usage by mode and synced docs with current runtime behavior.

## 0.1.1
- Fixed webview CSP to support code-split/lazy-loaded chunks.
- Removed stale Gemini TTS model settings and synced extension/runtime config.
- Updated extension details/installation/docs for first-time users.
- Hardened extension build so API key is not bundled from local `.env`.

## 0.1.0
- Initial VS Code extension release.
