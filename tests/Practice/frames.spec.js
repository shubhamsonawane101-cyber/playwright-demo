import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://zenetratechnologies.com/practice-app');
  await page.getByRole("button",{name:" Accept All "}).click()
  await page.getByText('🖼️').click();
  await page.getByTestId('load-practice-frame').click();

  const frame1= page.frameLocator('#practice-frame')
  await frame1.getByTestId("frame-name-input").fill("Shubham")
  await frame1.locator('#email').fill("abc@hmail.com")
  await frame1.locator('#phone').fill("9875647852")
  await frame1.getByTestId('frame-country-select').selectOption("India")
  await frame1.getByTestId('experience-intermediate').check()
  await frame1.getByTestId('frame-newsletter-checkbox').check()
  await frame1.getByTestId('frame-terms-checkbox').check()
  await frame1.getByTestId("frame-submit-btn").click()
  await expect(frame1.getByTestId('success-message')).toContainText("🎉 Form Submitted Successfully!")
});


test.only("Nested frames", async({page,context})=> {
  await page.goto("https://www.tutorialspoint.com/selenium/practice/nestedframes.php?utm_source=chatgpt.com")
  await page.waitForTimeout(9000)
  const frame2 = page.frameLocator('#frame1')
  const [newtab]= await Promise.all([
    context.waitForEvent('page'),
    frame2.locator('a[title="back to Selenium Tutorial"]').click()
  ])

  await expect(newtab).toHaveURL("https://www.tutorialspoint.com/selenium/index.htm")
//a[@title='back to Selenium Tutorial']
//a[title='back to Selenium Tutorial']

})

test('Nested Franes Practice',async({page})=>{
  page.goto('https://the-internet.herokuapp.com/nested_frames')
  const mainFrame= page.frameLocator('frameset')


})