import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.linkedin.com/');
  await page.getByRole('button', { name: 'Reject' }).click();
  await page.getByLabel('Primary').getByRole('link', { name: 'Jobs' }).click();
  await page.getByRole('button', { name: 'Dismiss' }).click();
  await page.getByRole('combobox', { name: 'Search job titles or companies' }).click();
  await page.getByRole('combobox', { name: 'Search job titles or companies' }).fill('QA tester');
  await page.getByRole('combobox', { name: 'Location' }).click();
  await page.getByRole('combobox', { name: 'Location' }).fill('London');
  await page.getByRole('combobox', { name: 'Location' }).press('Enter');

  //*[@id="jobs-search-panel"]/form/button/icon/svg
  await page.locator('[@id="jobs-search-panel"]/form/button/icon/svg').click();
  await page.locator('#main-content').getByRole('link', { name: 'Junior QA Manual Tester (' }).click();
  await page.getByRole('button', { name: 'Show more' }).click();
  
  await page.getByRole('button', { name: 'Show less' }).press('ArrowUp');
});