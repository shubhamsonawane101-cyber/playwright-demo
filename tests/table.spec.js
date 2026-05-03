import { test, expect } from '@playwright/test';
import { table } from 'node:console';

test.beforeEach('navigate to practice app', async ({ page }) => {
    await page.waitForTimeout(6000)
  await page.goto('https://zenetratechnologies.com/practice-app');
  //await expect(page).toHaveTitle(/Practice/);
  await page.getByRole('button', { name: 'Accept All' }).click();
  await page.getByText('Smart Table').click();
});

test('Add/Delete/edit table rows', async ({ page }) => {
  // Add a new row
  const table = page.getByTestId('smartTable');
 // await page.pause();
  await page.getByRole('button', { name: ' ➕ Add New Row ' }).click();     
  const addform = page.locator('[data-testid="addRowForm"]');
  await expect(addform).toBeVisible();

// fill test data
    await page.getByTestId('newFirstName').fill('John');
    await page.getByTestId('newLastName').fill('Doe');
    await page.getByTestId('newUsername').fill('johndoe');
    await page.getByTestId('newEmail').fill('john.doe@example.com');    
    await page.getByTestId('newAge').fill('30');
    await page.getByTestId ('saveNewRow').click();

//Verify new row is added
    const newRow = table.getByRole('row', { name: /John Doe johndoe/ });    
    await expect(newRow).toBeVisible(); 
    await expect(newRow.locator('td')).toContainText(['John', 'Doe', 'johndoe', 'john.doe@example.com ', '30'])


// Edit the newly added row
    await newRow.getByRole('button', { name: '  ✏️  ' }).click();
    await page.locator('//td[3]//input[@type="text"]').fill('johnnydoe');
    await page.locator('//td[5]//input[@type="text"]').fill('user123');
    await page.getByRole('button', { name: ' ✅ ' }).click();

// Verify the row is updated
    const updatedRow = table.locator('tr', { hasText: 'johnnydoe' }).first();
    await expect(updatedRow).toBeVisible();
    await expect(updatedRow.locator('td')).toContainText(['johnnydoe', 'Doe', 'user123', 'john.doe@example.com', '30']);

// Delete the newly added row

await updatedRow.getByRole('button', { name: ' 🗑️ ' }).click();

// Verify the row is deleted
await expect(table.locator('tr', { hasText: 'johnnydoe' })).toHaveCount(0);
});