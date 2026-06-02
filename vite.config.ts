import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  appType: 'mpa',
  build: {
    chunkSizeWarningLimit: 1200,
  },
  plugins: [react()],
  preview: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
  server: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
})
