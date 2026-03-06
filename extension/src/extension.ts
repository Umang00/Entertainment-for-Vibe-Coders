import * as vscode from "vscode";
import { promises as fs } from "fs";

const SECRET_KEY = "waitingRoom.apiKey";
const VIEW_TYPE = "waitingRoom.webview";

const DEFAULT_MODELS = {
  modelFlash: "gemini-3.1-flash-lite-preview",
};

type AppConfigMessage = {
  command: "APP_CONFIG";
  payload: {
    apiKey?: string;
    modelFlash: string;
  };
};

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand("waitingRoom.open", async () => {
      const panel = vscode.window.createWebviewPanel(
        VIEW_TYPE,
        "Waiting Room",
        vscode.ViewColumn.One,
        {
          enableScripts: true,
          localResourceRoots: [vscode.Uri.joinPath(context.extensionUri, "media", "web")],
        }
      );

      let isDisposed = false;
      panel.onDidDispose(() => {
        isDisposed = true;
      });

      panel.webview.html = await getWebviewHtml(panel.webview, context.extensionUri);

      panel.webview.onDidReceiveMessage(async (message: { command?: string }) => {
        if (message?.command === "READY_FOR_CONFIG") {
          if (isDisposed) return;
          const appConfig = await buildAppConfig(context);
          if (isDisposed) return;
          panel.webview.postMessage(appConfig);
          return;
        }

        if (message?.command === "REQUEST_SET_API_KEY") {
          if (isDisposed) return;
          const updated = await setApiKey(context);
          if (!updated) return;
          if (isDisposed) return;
          panel.webview.postMessage(await buildAppConfig(context));
        }
      });
    }),

    vscode.commands.registerCommand("waitingRoom.setApiKey", async () => {
      await setApiKey(context);
    }),

    vscode.commands.registerCommand("waitingRoom.clearApiKey", async () => {
      await context.secrets.delete(SECRET_KEY);
      vscode.window.showInformationMessage("Waiting Room API key removed from SecretStorage.");
    })
  );
}

export function deactivate() {
  // no-op
}

async function buildAppConfig(context: vscode.ExtensionContext): Promise<AppConfigMessage> {
  const cfg = vscode.workspace.getConfiguration("waitingRoom");
  const apiKey = await resolveApiKey(context);

  return {
    command: "APP_CONFIG",
    payload: {
      apiKey,
      modelFlash: cfg.get<string>("modelFlash") || DEFAULT_MODELS.modelFlash,
    },
  };
}

async function resolveApiKey(
  context: vscode.ExtensionContext
): Promise<string | undefined> {
  const secret = await context.secrets.get(SECRET_KEY);
  if (secret?.trim()) return secret.trim();

  const entered = await promptForApiKey();
  if (!entered?.trim()) {
    vscode.window.showWarningMessage(
      "Waiting Room is running without an API key. AI features will use local fallback responses."
    );
    return undefined;
  }

  const normalized = entered.trim();
  await context.secrets.store(SECRET_KEY, normalized);
  return normalized;
}

async function promptForApiKey(): Promise<string | undefined> {
  return vscode.window.showInputBox({
    title: "Waiting Room API Key",
    prompt: "Enter your Google Gemini API key",
    ignoreFocusOut: true,
    password: true,
    placeHolder: "AIza...",
  });
}

async function setApiKey(context: vscode.ExtensionContext): Promise<boolean> {
  const apiKey = await promptForApiKey();
  if (!apiKey?.trim()) {
    vscode.window.showWarningMessage("Waiting Room API key was not updated.");
    return false;
  }

  await context.secrets.store(SECRET_KEY, apiKey.trim());
  vscode.window.showInformationMessage("Waiting Room API key saved in VS Code SecretStorage.");
  return true;
}

async function getWebviewHtml(webview: vscode.Webview, extensionUri: vscode.Uri): Promise<string> {
  const webRoot = vscode.Uri.joinPath(extensionUri, "media", "web");
  const htmlUri = vscode.Uri.joinPath(webRoot, "index.html");
  const htmlPath = htmlUri.fsPath;

  let html = await fs.readFile(htmlPath, "utf8");
  const nonce = getNonce();

  html = html.replace(/(src|href)="([^"]+)"/g, (_match, attr: string, value: string) => {
    if (
      value.startsWith("http://") ||
      value.startsWith("https://") ||
      value.startsWith("data:") ||
      value.startsWith("#")
    ) {
      return `${attr}="${value}"`;
    }

    const normalized = value.startsWith("/") ? value.slice(1) : value;
    const onDisk = vscode.Uri.joinPath(webRoot, ...normalized.split("/").filter(Boolean));
    const webviewUri = webview.asWebviewUri(onDisk);
    return `${attr}="${webviewUri}"`;
  });

  const csp = [
    `default-src 'none'`,
    `img-src ${webview.cspSource} data: https:`,
    `style-src ${webview.cspSource} 'unsafe-inline'`,
    `font-src ${webview.cspSource}`,
    `script-src ${webview.cspSource} 'nonce-${nonce}'`,
    `connect-src https:`,
    `media-src ${webview.cspSource} data: blob: https:`,
  ].join("; ");

  html = html.replace("<head>", `<head><meta http-equiv=\"Content-Security-Policy\" content=\"${csp}\">`);
  html = html.replace(/<script([^>]*?)>/g, `<script nonce=\"${nonce}\"$1>`);

  return html;
}

function getNonce(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let text = "";
  for (let i = 0; i < 32; i += 1) {
    text += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return text;
}
