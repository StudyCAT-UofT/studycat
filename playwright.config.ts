import { defineConfig, devices } from '@playwright/test'

/**
 * Browser tests against the running dev stack. Run them in Docker:
 *   docker compose --profile e2e run --rm --no-deps playwright pnpm test:e2e
 * The app is expected to already be up (docker compose up -d); this config does not start it.
 */
export default defineConfig({
    testDir: './e2e',
    outputDir: './test-results',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
    use: {
        baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3001',
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
    },
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    ],
})
