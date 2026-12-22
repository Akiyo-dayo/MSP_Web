import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const apiProxy = {
  '/api': {
    target: 'https://akiyo.fun',
    changeOrigin: true,
    secure: true,
    timeout: 12000,
  },
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  build: {
    assetsDir: 'assets/app',
  },
  plugins: [react()],
  server: {
    host: true,
    port: 7100,
    strictPort: false,
    proxy: apiProxy,
  },
  preview: {
    host: true,
    proxy: apiProxy,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
