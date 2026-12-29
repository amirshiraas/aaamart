import { fileURLToPath } from 'node:url'
import netlify from '@netlify/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // The Netlify plugin runs the functions and a local Postgres during `npm run dev`.
  plugins: [react(), tailwindcss(), process.env.VITEST ? null : netlify()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { include: ['tests/**/*.test.ts'], testTimeout: 30_000, hookTimeout: 60_000 },
})
