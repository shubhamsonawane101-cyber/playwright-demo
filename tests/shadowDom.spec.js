import { test, expect } from '@playwright/test';
// test('shadow DOM validation', async ({ page }) => {
//     await page.goto('https://zenetratechnologies.com/practice-app');
//     await page.getByRole('button', { name: 'Accept All' }).click();
//     await page.getByText('Shadow DOM').click();
//     await page.getByTestId('shadow-button').click();
//     await expect(page.getByText('Button clicked successfully!')).toBeVisible();
// });


test('Modals validation', async ({ page }) => {
    await page.goto('https://zenetratechnologies.com/practice-app');
    await page.getByRole('button', { name: 'Accept All' }).click();
    await page.getByText('Modals').click();
    await page.getByTestId("openDialog").click();
    await page.getByTestId('dialogConfirm').click();
});
