import {test,expect} from "@playwright/test"

test('Shadow Dom', async({page})=> {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Shadow DOM").click()
    const a= await page.getByText("Not clicked").textContent()
    console.log("Status before clicking the button"+ a)
    await page.getByRole("button", {name:"Click Me"}).click()
    const b= await page.getByText("Button clicked successfully!").textContent()
    console.log("After clicking button"+b)
})