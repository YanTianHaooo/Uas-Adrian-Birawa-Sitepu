import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy ini jalan di server Vite (Node), bukan di browser — jadi
    // aturan CORS dari fakenews.squirro.com tidak berlaku di sini.
    // Browser cukup fetch ke "/api/news/sport" di origin yang sama.
    proxy: {
      '/api': {
        target: 'https://fakenews.squirro.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
