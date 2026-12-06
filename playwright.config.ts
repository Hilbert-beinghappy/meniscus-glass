import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  workers: 1,
  reporter: [['line']],
  use: { baseURL: 'http://127.0.0.1:4179', viewport: { width: 1100, height: 720 } },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js',
    url: 'http://127.0.0.1:4179/',
    reuseExistingServer: !process.env.CI,
  },
})
