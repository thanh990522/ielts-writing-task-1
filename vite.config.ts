import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SharedArrayBuffer enables multithreaded local inference on supported browsers.
const headers = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
}
export default defineConfig({
  plugins: [react()],
  server: { headers },
  preview: { headers },
})
