import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SharedArrayBuffer enables multithreaded local inference on supported browsers.
const headers = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
}
export default defineConfig({
  // Keep asset URLs valid on a custom domain and under a project subdirectory.
  base: './',
  plugins: [react()],
  server: { headers },
  preview: { headers },
})
