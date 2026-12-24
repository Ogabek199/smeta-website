import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { aiChatPlugin } from "./vite-ai-chat.ts";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [
      react(),
      aiChatPlugin({
        apiKey: env.AI_API_KEY || env.GEMINI_API_KEY || "",
        apiUrl: env.AI_API_URL || "",
        model: env.AI_MODEL || "",
      }),
    ],
    build: {
      rollupOptions: {
        input: {
          main: "index.html",
          tez: "tez.html",
        },
      },
    },
  };
});
