import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  // GitHub Pages serves the site from /Minus-Nungambakkam-Landing/
  base: command === 'build' ? '/Minus-Nungambakkam-Landing/' : '/',
  plugins: [react()],
}))
