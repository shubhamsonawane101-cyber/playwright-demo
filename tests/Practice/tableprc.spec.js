import {test,expect} from "@playwright/test"

test.beforeEach("Open URL and go to Table", async({page})=>{
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("📋").click()
})

test("Table handling", async({page})=>{
    const table= await page.getByTestId("smartTable")
    const columns= await table.locator('thead tr th')
    console.log('No. of columns '+await columns.count())

    const rows=await table.locator('tbody tr')
    console.log(rows)
    console.log('No. of rows '+await rows.count())

    expect(await columns.count()).toBe(7)
    expect(await rows.count()).toBe(8)
})