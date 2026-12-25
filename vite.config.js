import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// `base` must match the GitHub Pages sub-path:
// the site is served at https://<user>.github.io/clinic-website/
export default defineConfig({
  base: '/clinic-website/',
  plugins: [react()],
})
