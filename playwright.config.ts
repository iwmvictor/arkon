import { defineConfig } from '@playwright/test'
const baseURL = 'http://127.0.0.1:4317'
export default defineConfig({
  testDir: './tests',
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 4317',
    url: baseURL,
    timeout: 60000,
  },
  workers: 2,
})
