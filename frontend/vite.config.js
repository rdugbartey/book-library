import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use GitHub Pages base path only when explicitly requested
export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/project-react/' : '/',
  plugins: [react()],
})
