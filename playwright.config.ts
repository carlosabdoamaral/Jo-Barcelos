import { defineConfig, devices } from '@playwright/test'
import config from './site.config.ts'

const port = 4173
export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: `http://localhost:${port}${config.basePath}` },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: `npm run build && npx vite preview --port ${port} --strictPort`,
    url: `http://localhost:${port}${config.basePath}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
})
