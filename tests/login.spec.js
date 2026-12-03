import {test, expect} from '@playwright/test';

test('Login Test', async ({ page }) => {
  await page.goto('https://demo.applitools.com/')
  await page.locator('[placeholder="Enter your username"]').fill('username')
  await page.pause()
  await page.locator('[placeholder="Enter your password"]').fill('password')
  await page.locator('text=Sign in').click()
})