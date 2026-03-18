import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Use a relative base so assets load correctly when deployed to subpaths
  base: './',
  plugins: [react()],
})
