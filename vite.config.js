import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/auth': 'http://localhost:8080',
      '/exams': 'http://localhost:8080',
      '/submissions': 'http://localhost:8080',
      '/evaluations': 'http://localhost:8080',
    },
  },
})
