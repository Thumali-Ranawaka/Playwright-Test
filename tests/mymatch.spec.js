import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://mymatchlk.vercel.app/');
  await page.getByRole('navigation').getByRole('link', { name: 'Browse Profiles' }).click();
  await page.locator('.toggle-switch > span').click();
  await page.getByLabel('', { exact: true }).check();
  await page.getByLabel('', { exact: true }).click();
  await page.getByLabel('', { exact: true }).check();
  await page.getByRole('img', { name: 'Profile' }).first().click();
  await page.getByRole('button', { name: '✕' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Contact Us' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.locator('section').getByRole('link', { name: 'Instagram' }).click();
  const page1 = await page1Promise;
  await page.getByRole('link', { name: 'LinkedIn' }).click();
  await page.getByRole('link', { name: 'Terms of Service' }).click();
  await page.getByRole('link', { name: 'Cookie Policy' }).first().click();
});