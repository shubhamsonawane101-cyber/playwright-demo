import {test,expect} from "@playwright/test";
import fs from 'fs'
import path from 'path'
import {parse} from 'csv-parse/sync'

test.skip("Grid form Submission using normal selectors", async({page}) => {

    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByText("Grid Forms").click()
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.locator('#firstName').fill("Shubham");
    await page.getByLabel("Last Name *").fill("Sonawane");
    await page.getByPlaceholder("Enter email address (e.g., user@example.com)").fill("shubham.sonawane@example.com");
    await page.getByTestId("country").selectOption("India");
    await page.getByLabel("City *").selectOption("New York");
    await page.getByTestId("jobRole").fill("Software engg");
    await page.locator("#experience").selectOption("0-1 years");
    await page.getByRole("button", {name:" Submit "}).click();

    // const options= await page.locator("#country option")
    // console.log(await options.count());
    // expect (await options.count()).toBe(11);

    //get the options

    const options= await page.getByTestId("country").locator("option")
    console.log(await options.count());
    expect (await options.count()).toBe(11);

});

test.skip("Grid form Submission using css selectors", async({page}) => {

    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Grid Forms").click()
    
    //await page.locator("button:has-text('  Fill Sample Data  ')").click()
    //await page.locator("//button[text()=' Fill Sample Data ']").click()
    //await page.pause()
    await page.locator("//input[@id='firstName']").fill("Shubham");
    await page.locator("//input[@id='lastName']").fill("Sonawane");
    await page.locator("//input[@id='gridEmail']").fill("shubham@123.com");
    await page.locator("//select[@id='country']").selectOption("India");
    await page.locator("//select[@id='city']").selectOption("Mumbai");
    await page.locator("//input[@id='jobRole']").fill("Software engg");
    await page.locator("//select[@id='experience']").selectOption("0-1 years");
    await page.locator('//button[text()=" Submit "]').click()
    await page.pause()
    

})
const testdata= require("../../test data/GridFrom.json")
testdata.forEach(data=>{
test.skip(`Grid form Submission using dd for user ${data.Firstname} ${data.Lastname}`, async({page}) => {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Grid Forms").click()
    await page.locator('#firstName').fill(data.Firstname)
    await page.getByLabel("Last Name *").fill("Sonawane");
    await page.getByPlaceholder("Enter email address (e.g., user@example.com)").fill("shubham.sonawane@example.com");
    await page.getByTestId("country").selectOption("India");
    await page.getByLabel("City *").selectOption("New York");
    await page.getByTestId("jobRole").fill("Software engg");
    await page.locator("#experience").selectOption("0-1 years");
    await page.getByRole("button", {name:" Submit "}).click();

})});


const csvpath= path.join(__dirname,'../../test data/TestDataGF2.csv')
const csvcontent= fs.readFileSync(csvpath,'utf-8')
const csvtestdata= parse(csvcontent,{columns:true,skip_empty_lines:true})
csvtestdata.forEach(csvdata=>{
test(`Grid form Submission using csv for user ${csvdata.Firstname} ${csvdata.Lastname}`, async({page}) => {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Grid Forms").click()
    await page.locator('#firstName').fill(csvdata.Firstname)
    await page.getByLabel("Last Name *").fill("Sonawane");
    await page.getByPlaceholder("Enter email address (e.g., user@example.com)").fill("shubham.sonawane@example.com");
    await page.getByTestId("country").selectOption("India");
    await page.getByLabel("City *").selectOption("New York");
    await page.getByTestId("jobRole").fill("Software engg");
    await page.locator("#experience").selectOption("0-1 years");
    await page.getByRole("button", {name:" Submit "}).click();

})});
