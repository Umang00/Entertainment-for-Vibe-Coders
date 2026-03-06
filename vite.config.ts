import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    const bundledApiKey = mode === 'extension' ? '' : (env.GEMINI_API_KEY ?? '');
    return {
      base: './',
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      build: {
        chunkSizeWarningLimit: 500,
        rollupOptions: {
          output: {
            manualChunks: {
              react: ['react', 'react-dom'],
              gemini: ['@google/genai'],
              icons: ['lucide-react']
            }
          }
        }
      },
      define: {
        'process.env.API_KEY': JSON.stringify(bundledApiKey),
        'process.env.GEMINI_API_KEY': JSON.stringify(bundledApiKey),
        'process.env.GEMINI_MODEL_FLASH': JSON.stringify(env.GEMINI_MODEL_FLASH ?? '')
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
