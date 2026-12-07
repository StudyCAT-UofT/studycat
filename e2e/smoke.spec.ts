import { test, expect } from '@playwright/test'

test('unauthenticated visitors can reach the login page', async ({ page }) => {
    await page.goto('/login')
    await expect(page).toHaveURL(/\/login/)
    await expect(page.getByLabel('UTORid')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible()
})
