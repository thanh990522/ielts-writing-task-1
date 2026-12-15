import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Keep asset URLs valid on a custom domain and under a project subdirectory.
  base: './',
  plugins: [react()],
})
