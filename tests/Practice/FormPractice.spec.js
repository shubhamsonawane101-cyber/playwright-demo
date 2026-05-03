import {test,expect} from "@playwright/test";

test("Form Practice", async({page}) => {

    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Form Practice").click();
    await page.getByTestId("combinedFirstName").fill("Shubham")
    await page.getByTestId("combinedLastName").fill("Sonawane")
    await page.getByTestId("combinedEmail").fill("shubham@123.com")
    await page.getByTestId("combinedPhone").fill("1234567890")
    await page.getByTestId("combinedDateOfBirth").type("10061996");
    await page.getByTestId("combinedAge").fill("29")
    await page.getByTestId("combinedCountry").selectOption("India")
    await page.getByTestId("combinedCity").selectOption("Mumbai")
    await page.getByTestId("combinedAddress").fill("abc, flat-102")
    await page.getByTestId("combinedZipCode").fill("411033")
    await page.getByTestId("combinedJobRole").selectOption("Software Engineer")
    await page.getByTestId("combinedCompany").fill("ABC")
    await page.getByTestId("combinedSalary").fill("123456")
    await page.getByTestId("combinedUsername").fill("ABCD")
    await page.getByTestId("combinedPassword").fill("ABCD@12345")
    await page.getByTestId("combinedConfirmPassword").fill("ABCD12345")
    
    await page.getByTestId("combinedTerms").check()
    await page.getByTestId("combinedNotifications").check()
    await page.getByTestId("combinedNotifications").uncheck()
    await expect(page.getByTestId("combinedTerms")).toBeChecked()
    await expect(page.getByTestId("combinedNotifications")).not.toBeChecked()
    await page.pause()
    await page.getByTestId("radioCommEmail").check()
    await page.getByTestId("radioWorkHybrid").check()
    await page.getByTestId("combinedSubmit").click()
});