import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built assets resolve correctly regardless of which
// path GitHub Pages serves the repo from (user page root or /repo-name/).
export default defineConfig({
  plugins: [react()],
  base: './',
})
