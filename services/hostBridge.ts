import { setGeminiRuntimeConfig } from "./geminiService";

type VsCodeApi = {
  postMessage: (message: unknown) => void;
};

type ExtensionMessage =
  | {
      command: "APP_CONFIG";
      payload: {
        apiKey?: string;
        modelFlash?: string;
      };
    }
  | { command: string; payload?: unknown };

declare global {
  interface Window {
    acquireVsCodeApi?: () => VsCodeApi;
  }
}

export const initHostBridge = () => {
  if (!window.acquireVsCodeApi) return;

  const vscode = window.acquireVsCodeApi();
  vscodeApi = vscode;

  window.addEventListener("message", (event: MessageEvent<ExtensionMessage>) => {
    const message = event.data;
    if (!message || message.command !== "APP_CONFIG") return;

    setGeminiRuntimeConfig({
      apiKey: message.payload?.apiKey,
      modelFlash: message.payload?.modelFlash,
    });
  });

  vscode.postMessage({ command: "READY_FOR_CONFIG" });
};

let vscodeApi: VsCodeApi | null = null;

export const isExtensionHost = (): boolean => Boolean(window.acquireVsCodeApi);

export const requestExtensionSetApiKey = () => {
  if (!vscodeApi) return;
  vscodeApi.postMessage({ command: "REQUEST_SET_API_KEY" });
};
