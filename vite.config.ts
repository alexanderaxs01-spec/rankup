import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import TanStackStart from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import cloudflare from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [react(), TanStackStart(), tailwindcss(), tsconfigPaths(), cloudflare()],
  server: {
    middlewareMode: false,
  },
});
