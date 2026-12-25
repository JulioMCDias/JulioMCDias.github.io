import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ['babel-plugin-styled-components'],
      },
    }),
    svgr(),
  ],
  base: '/',
  test: {
    environment: 'jsdom',
    include: [
      'tests/**/*.test.{ts,tsx}',
      'tools/repo-checks/tests/**/*.test.{ts,mjs}',
    ],
    setupFiles: './tests/setup.ts',
  },
})
