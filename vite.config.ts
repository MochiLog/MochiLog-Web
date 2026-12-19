import { defineConfig } from "vite";
import hono from "@hono/vite-dev-server";

export default defineConfig(({ mode }) => ({
  plugins: [
    hono({
      entry: "src/index.tsx",
      injectClientScript: mode !== "test",
    }),
  ],
}));
