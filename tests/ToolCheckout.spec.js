import { test, expect } from '@playwright/test';

test.only('test', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  await page.locator('[data-test="nav-categories"]').click();
  await page.locator('[data-test="nav-power-tools"]').click();
  await page.locator('[data-test="category-01KR3GFRAJVKYG99T500XH6ADK"]').check();
  await page.locator('[data-test="product-01KR3GFRG3N2V6JP8PPRZEGCPW"]').click();
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('body').press('ArrowDown');
  await page.locator('[data-test="add-to-cart"]').click();
  await page.getByRole('alert', { name: 'Product added to shopping' }).click();
  await page.locator('[data-test="nav-cart"]').click();
  await page.locator('[data-test="proceed-1"]').click();
});