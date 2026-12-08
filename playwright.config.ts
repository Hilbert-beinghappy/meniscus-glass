import { defineConfig } from '@playwright/test'

// The demo's port (vite.config.ts): PORT lets several checkouts test at once.
const origin = `http://127.0.0.1:${process.env.PORT ?? 4179}`

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  workers: 1,
  reporter: [['line']],
  use: { baseURL: origin, viewport: { width: 1100, height: 720 } },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js',
    url: `${origin}/`,
    reuseExistingServer: !process.env.CI,
  },
})
