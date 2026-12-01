import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy redireciona chamadas de API para o backend em dev
    proxy: {
      '/auth': {
        target: 'https://preg-math-main-main.onrender.com',
        changeOrigin: true,
      },
      '/busca': {
        target: 'https://preg-math-main-main.onrender.com',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
