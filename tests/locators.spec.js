import { test, expect } from '@playwright/test';

test.beforeEach('navigate to practice app', async ({ page }) => {
  await page.goto('https://zenetratechnologies.com/practice-app');
  await expect(page).toHaveTitle(/Practice/);
  await page.getByRole('button', { name: 'Accept All' }).click();
  await page.getByText('Modals').click();
});

test('TC001: Valid Form Submission', async ({ page }) => {
    await page.getByRole('button', { name: 'Accept All' }).click();
    await page.getByPlaceholder('Enter first name (letters only)').fill('John');
    await page.getByLabel('Last Name').fill('Doe');
    await page.getByLabel('Email *').fill('john.doe@example.com');
    await page.getByTestId('country').selectOption('USA');
    await page.getByTestId('city').selectOption('New York');
    await page.getByTestId('jobRole').fill('Software Engineer')
    await page.getByTestId('experience').selectOption('2-5 years');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('Grid form submitted successfully!')).toBeVisible();
});

test('TC002: Sample Data Auto-Fill', async ({ page }) => {
    await page.getByRole('button', { name: 'Accept All' }).click();
    await page.getByRole('button', { name: 'Fill Sample Data' }).click();
    await page.getByPlaceholder('Enter first name (letters only)').click();
    await page.getByPlaceholder('Enter first name (letters only)').press('Tab');
    await page.getByPlaceholder('Enter first name (letters only)').press('Tab');
    await expect(page.getByText(' ✓ Valid first name ')).toBeVisible();
    await expect(page.getByText(' ✓ Valid last name ')).toBeVisible();
    await page.getByTestId('gridEmail').click();
    await page.getByPlaceholder('Enter first name (letters only)').press('Tab');
    await expect(page.getByText(' ✓ Valid email address ')).toBeVisible();
});

test('TC003: Required Field Validation', async ({ page }) => {
    await page.getByRole('button', { name: 'Accept All' }).click();
    await page.getByLabel('Last Name').fill('Doe');
    await page.getByLabel('Email *').fill('john.doe@example.com');
    await page.getByTestId('country').selectOption('USA');
    await page.getByTestId('city').selectOption('New York');
    await page.getByTestId('jobRole').fill('Software Engineer')
    await page.getByTestId('experience').selectOption('2-5 years');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('Please fix the validation')).toBeVisible();
    
});

test('TC004: Name Field Character Validation', async ({ page }) => {
    await page.getByRole('button', { name: 'Accept All' }).click();
    await page.getByPlaceholder('Enter first name (letters only)').fill('John123');
    await page.getByLabel('Last Name').click();
    await expect(page.getByText('Name can only contain letters, spaces, hyphens, and apostrophes.')).toBeVisible();
});


test('TC005: Email Format Validation', async ({ page }) => {
await page.getByRole('button', { name: 'Accept All' }).click();
await page.getByLabel('Email *').fill('notanemail');
await page.getByLabel('Email *').press('Tab');
await expect(page.getByText('Please enter a valid email address.')).toBeVisible();
});

                   // **Form Practice///

test('Form practice validation test', async ({ page }) => {
    await page.getByRole('button', { name: 'Accept All' }).click();
   await page.getByText('📝').click();
   await page.getByPlaceholder('Enter first name (letters only)').fill('Shubham');
   await page.getByTestId('combinedLastName').fill('Sonawane');
   await page.getByTestId('combinedEmail').fill('ss@gmail.com');
   await page.getByTestId('combinedPhone').fill('1234567890');
   await page.getByTestId('combinedDateOfBirth').type('01-01-1990');
   await page.getByTestId('combinedAge').fill('30');
   await page.getByTestId('combinedCountry').selectOption('India');
   await page.getByTestId('combinedCity').selectOption('Mumbai');
   await page.getByTestId('combinedAddress').fill('123, ABC Street');
   await page.getByTestId('combinedZipCode').fill('400001');
   await page.getByTestId('combinedJobRole').selectOption('QA Engineer');
   await page.getByTestId('combinedCompany').fill('Tech Solutions');
   await page.getByTestId('combinedSalary').fill('50000');
   await page.getByTestId('combinedUsername').fill('abc');
   await page.getByTestId('combinedPassword').fill('Abc@1234');
   await page.getByTestId('combinedConfirmPassword').fill('Abc@1234');
   await page.getByTestId('combinedNewsletter').check();
   await page.getByTestId('combinedNotifications').uncheck();
   await page.getByTestId('radioCommEmail').click();
});

              //  **Modals Practice///


  //dialog
  await page.getByTestId('openDialog').click();
  await page.getByTestId('dialogConfirm').click(); 

  //tooltip
  await page.getByTestId('tooltipTrigger').hover(); 
  await expect(page.getByText(' This is a tooltip that appears on hover or click. Perfect for automation testing! ')).toBeVisible();
  
  //new window
  await page.getByTestId('openWindow').click(); 
  await page.getByTestId('windowInput').fill('Testing new window');
  await page.getByTestId('windowSelect').selectOption('option2');
  await page.getByTestId('windowCheckbox').check();
  await page.pause()
  await page.getByRole('button', { name: 'Close' }).click();
  
  popover
  await page.getByTestId('togglePopover').click();
  await page.getByTitle('Popover Title').isVisible();
  await expect(page.getByText(' This is a popover content example. You can test automation interactions with this element.')).toBeVisible();
  await page.getByTestId('togglePopover').click();

  Toaster
  await page.getByTestId('successToastr').click();
  await expect(page.getByText('Success! Operation completed successfully.')).toBeVisible();
  await page.getByTestId('errorToastr').click();
  await expect(page.getByText('Error! Something went wrong.')).toBeVisible();
  await page.getByTestId('warningToastr').click();
  await expect(page.getByText('Warning! Please check your input.')).toBeVisible();
  await page.getByTestId('infoToastr').click();
  await expect(page.getByText('Info: Here is some useful information.')).toBeVisible();
});

//Simple alerts

test('Simple Alert validation', async ({ page }) => {
    page.on('dialog', async dialog => {
       // expect(dialog.message()).toBe('This is a simple alert');
        await dialog.accept();
    });
    await page.getByTestId('simpleAlert').click();
});

test('Confirm Alert validation', async ({ page }) => {
    page.on('dialog', async dialog => {
       // expect(dialog.message()).toBe('This is a simple alert');
        await dialog.dismiss();
    });
    await page.getByTestId('confirmAlert').click();
});

test('Prompt Alert validation', async ({ page }) => {
    page.on('dialog', async dialog => {
       // expect(dialog.message()).toBe('This is a simple alert');
        await dialog.accept('Playwright Test');
    });
    await page.getByTestId('promptAlert').click();
});

New tab handling

test('handle new tab', async ({ page,context }) => {    
    const [newPage] = await Promise.all([   
        context.waitForEvent('page'),   
        page.getByTestId('openNewTab').click()
    ]);
    await expect(newPage).toHaveURL('https://zenetratechnologies.com/practice-app');
});

test('handle new window', async ({ page,context }) => {    
    const [newPage] = await Promise.all([   
        context.waitForEvent('page'), 
        page.getByTestId('openNewWindow').click()
    ]);
    await expect(newPage).toHaveURL('https://zenetratechnologies.com/practice-app');
});

test.only('open external link', async ({ page,context }) => {    
    const [newPage] = await Promise.all([   
        context.waitForEvent('page'),
        page.getByTestId('openExternalLink').click()
    ]);
    await expect(newPage).toHaveURL('https://playwright.dev/');
});

