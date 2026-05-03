import {test,expect} from "@playwright/test"

test("Finding CSK points from the points table", async({page})=>{
    await page.waitForTimeout(6000)
    await page.goto("https://www.iplt20.com/matches/points-table")
    await page.getByRole('button',{name:'Accept cookies'}).click()
    //const Table1= await page.locator('tbody#pointsdata')
    const tableBody= await page.locator('#pointsdata')
    const PBKSrow= page.locator('tbody tr', { has: page.getByText('PBKS')})
    const PBKSpoints = await PBKSrow.locator('td').nth(10).innerText()
    console.log(PBKSpoints)
    const NoOfTeams= await tableBody.locator('tr')
    await NoOfTeams.first().waitFor()
    console.log("No. of Teams:- "+await NoOfTeams.count())
})