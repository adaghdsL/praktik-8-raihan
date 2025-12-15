import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/praktik-8-raihan/', // <-- SESUAIKAN DENGAN NAMA REPO
});