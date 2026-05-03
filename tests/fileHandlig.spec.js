import { test, expect } from '@playwright/test';

test.beforeEach('navigate to practice app', async ({ page }) => {
  await page.goto('https://zenetratechnologies.com/practice-app');
  await expect(page).toHaveTitle(/Practice/);
  await page.getByRole('button', { name: 'Accept All' }).click();
  await page.getByText('File Ops').click();
});

