import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['twisty-musky-unbaked.ngrok-free.dev'],
    // allowedHosts: ["advanceddevopscourse.duckdns.org"],
    proxy: {
      "/api": {
        target: "http://server:5000",
        changeOrigin: true,
      },
    },
  },
});
