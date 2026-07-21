import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for the mobile H5 reading app.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
