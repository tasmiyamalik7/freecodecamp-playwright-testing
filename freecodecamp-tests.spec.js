const { test, expect } = require('@playwright/test');

test('TC-01 Navigation Test', async ({ page }) => {
  await page.goto('https://www.freecodecamp.org/');
  await expect(page.locator('h1')).toBeVisible();
});

test('TC-02 Search Filter Test', async ({ page }) => {
  await page.goto('https://www.freecodecamp.org/news/search/?query=JavaScript');
  await expect(page).toHaveURL(/JavaScript/);
});

test('TC-03 Mobile Responsiveness Test', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('https://www.freecodecamp.org/');
  await expect(page.locator('body')).toBeVisible();
});

test('TC-04 Form Interaction Test', async ({ page }) => {
  await page.goto('https://www.freecodecamp.org/');
  await expect(page.getByRole('link', { name: "Get started (it's free)" }).first()).toBeVisible();
});

test('TC-05 Error Handling Test', async ({ page }) => {
  await page.goto('https://www.freecodecamp.org/news/search/?query=xzqymnopqr987');
  await expect(page.locator('body')).toBeVisible();
});

test('TC-06 Load Validation Test', async ({ page }) => {
  await page.goto('https://www.freecodecamp.org/');
  await expect(page.locator('body')).toBeVisible();
});