import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  // Keep asset URLs valid on a custom domain and under a project subdirectory.
  base: './',
  plugins: [react()],
  // Cache the reference material independently from the UI and from new writing packs.
  build:
    mode === 'offline'
      ? {}
      : {
          rollupOptions: {
            output: {
              manualChunks: {
                'task-one': ['./src/course.ts', './src/book/guides.ts', './src/plots.ts'],
                'grammar-course': ['./src/grammarCourse/index.ts'],
                grammar: ['./src/grammar/index.ts'],
                'task-two': ['./src/essay/units.ts'],
              },
            },
          },
        },
}))
