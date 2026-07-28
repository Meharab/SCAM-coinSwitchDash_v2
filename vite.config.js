import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://dhan.globallywebsolutions.ca",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
