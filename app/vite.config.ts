import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/dio-lab-vibe-coding-app-financas/',
  plugins: [react()],
})
