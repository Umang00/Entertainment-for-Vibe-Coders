
# 🧩 How to Convert Waiting Room to a VS Code Extension

This guide assumes you have never built a VS Code extension before. It outlines the exact steps to take this React web app and package it into a `.vsix` file that can be installed on VS Code.

## 🛑 Prerequisites
1.  **Node.js** installed.
2.  **VS Code** installed.
3.  **Git** installed.

---

## Phase 1: Initialize the Extension Project

We will not "convert" the existing folder directly. Instead, we will create a *new* Extension project and move our code *into* it.

1.  **Install the Generator:**
    Open your terminal and run:
    ```bash
    npm install -g yo generator-code
    ```

2.  **Create the Project:**
    Run:
    ```bash
    yo code
    ```
    *   **Select:** `New Extension (TypeScript)`
    *   **Name:** `Waiting Room`
    *   **Identifier:** `waiting-room`
    *   **Description:** `Developer distraction tool`
    *   **Package Manager:** `npm` (or `yarn` if you prefer)

3.  **Prepare the Folder:**
    Inside your new `Waiting Room` folder, create a new folder named `webview-ui`.

---

## Phase 2: Migrate Your React Code

1.  **Copy Files:**
    Copy **everything** from your current React project (the one you are reading this file in) into the `webview-ui` folder **EXCEPT** `.git` and `node_modules`.

2.  **Build Configuration (Crucial Step):**
    VS Code extensions load files from the local disk, so standard web paths like `/assets/image.png` will break. You need to configure your builder (Vite/Webpack) to use **relative paths**.
    *   If using Vite, set `base: './'` in `vite.config.ts`.
    *   Run the build command inside `webview-ui`:
        ```bash
        cd webview-ui
        npm install
        npm run build
        ```
    *   This creates a `dist` (or `build`) folder containing `index.html` and `assets/`.

---

## Phase 3: Connect Extension to React (`extension.ts`)

Open `src/extension.ts` in your new project. This is the "Backend" of the extension.

1.  **Register the Command:**
    ```typescript
    import * as vscode from 'vscode';

    export function activate(context: vscode.ExtensionContext) {
      const disposable = vscode.commands.registerCommand('waitingroom.start', () => {
        // Create the panel
        const panel = vscode.window.createWebviewPanel(
          'waitingRoom',
          'Waiting Room',
          vscode.ViewColumn.One,
          {
            enableScripts: true,
            localResourceRoots: [vscode.Uri.joinPath(context.extensionUri, 'webview-ui', 'dist')]
          }
        );

        // Load the HTML
        const htmlPath = vscode.Uri.joinPath(context.extensionUri, 'webview-ui', 'dist', 'index.html');
        // You'll need a helper function here to read the file and replace CSS/JS links
        // with specially formatted "webview URIs".
        panel.webview.html = getWebviewContent(panel.webview, context.extensionUri);
        
        // PASS THE API KEY (See Phase 4)
        const apiKey = vscode.workspace.getConfiguration('waitingRoom').get('apiKey');
        panel.webview.postMessage({ command: 'SET_KEY', key: apiKey });
      });

      context.subscriptions.push(disposable);
    }
    ```

---

## Phase 4: Handling the API Key (Security)

**⚠️ IMPORTANT:** Do not bundle your API Key.
You must ask the user to provide their own key.

1.  **Update `package.json`:**
    Add a configuration section so users can enter their key in VS Code Settings.
    ```json
    "contributes": {
      "commands": [{ "command": "waitingroom.start", "title": "Open Waiting Room" }],
      "configuration": {
        "title": "Waiting Room",
        "properties": {
          "waitingRoom.apiKey": {
            "type": "string",
            "description": "Enter your Google Gemini API Key here."
          }
        }
      }
    }
    ```

2.  **Update React (`App.tsx` or `geminiService.ts`):**
    You need to listen for the message from the extension.
    ```typescript
    // In React
    useEffect(() => {
      window.addEventListener('message', event => {
        const message = event.data;
        if (message.command === 'SET_KEY') {
          // Initialize Gemini with message.key
          initializeGemini(message.key);
        }
      });
    }, []);
    ```

---

## Phase 5: Packaging & Publishing

1.  **Install `vsce`:**
    ```bash
    npm install -g vsce
    ```

2.  **Package Locally:**
    Inside the extension root:
    ```bash
    vsce package
    ```
    This creates a `.vsix` file. You can drag and drop this file into VS Code > Extensions to test it.

3.  **Publish to Marketplace:**
    1.  Create a Microsoft Account.
    2.  Go to [Azure DevOps](https://dev.azure.com/) and create a **Personal Access Token (PAT)**.
    3.  Create a publisher at the [VS Marketplace Management Portal](https://marketplace.visualstudio.com/manage).
    4.  Login in terminal:
        ```bash
        vsce login <publisher id>
        ```
    5.  Publish:
        ```bash
        vsce publish
        ```

## 📚 Resources & Keywords

If you get stuck, search for these specific terms on YouTube or Google:
*   *"VS Code Webview API React"*
*   *"Passing data between VS Code extension and React Webview"*
*   *"VS Code Extension Configuration Settings"*
*   *"Publishing VS Code Extension step by step"*

**Official Docs:** [code.visualstudio.com/api](https://code.visualstudio.com/api)
