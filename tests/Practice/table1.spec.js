import {test,expect} from "@playwright/test"

// test.beforeEach("Open URL and go to Table", async({page})=>{
//     await page.goto("https://zenetratechnologies.com/practice-app")
//     await page.getByRole("button",{name:" Accept All "}).click()
//     await page.getByText("📋").click()
// })

test("Table test",async({page})=> {

    //Create new row
    const table= page.getByTestId("smartTable")
    await page.getByTestId("addRowBtn").click()
    await page.getByTestId("newFirstName").fill("Shubham")
    await page.getByTestId("newLastName").fill("ABC")
    await page.getByTestId("newUsername").fill("SSS")
    await page.getByTestId("newEmail").fill("ss@abc.com")
    await page.getByTestId("newAge").fill("29")
    await page.getByTestId('saveNewRow').click()

    //Validate new row
    const newRow= table.locator('tr', {hasText:"Shubham"})
    await expect(newRow).toBeVisible()
    
    //Read new row
    await expect(newRow.locator('td')).toContainText([
        'Shubham','SSS','ss@abc.com','29'
    ])
    
    //Modify new Row
    await newRow.getByText("  ✏️  ").click()

        //edit data now
    await page.locator('//td[3]//input[@type="text"]').fill("Vedant")  
    await page.getByRole('button', {name:' ✅ '}).click()

    //verify updates row
    const updatedRow= table.locator('tr', {hasText:'Vedant'})
    await expect(updatedRow).toBeVisible()
    await expect(updatedRow.locator('td')).toContainText([
        'Vedant','SSS','ss@abc.com','29'
    ])

    //Delete Updated row
    await updatedRow.getByRole('button',{name: ' 🗑️ '}).click()

    //No.of columns
    const Columns=table.locator('thead tr th')
    const Row=table.locator('tbody tr')
    console.log(await Columns.count())
    console.log(await Row.count())

})

test("table scenario", async({page,context})=>{
    await page.goto("https://practicetestautomation.com/practice-test-table/")
    const Table1= await page.locator('#courses_table')
    const columns= Table1.locator('thead tr th')
    console.log(await columns.count())
    const rows= Table1.locator('tbody tr')
    console.log(await rows.count())
    //const rowData= await Table1.locator('tbody tr td').nth(5).textContent()
    // await rowData.click()
    const[newTab1]= await Promise.all([
        context.waitForEvent('page'),
        await Table1.locator('//tbody/tr[1]/td[6]').click()
    ])
        expect(newTab1).toHaveURL('https://www.udemy.com/course/selenium-webdriver-test-framework-from-scratch/?couponCode=APRIL2026')
    const rowData= await (Table1.locator('//tbody/tr[1]')).textContent()
    console.log(rowData)
})

test.only("table scenario-2", async({page,context})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const Table2= await page.getByRole('table', {name:'BookTable'})
    const columns2= Table2.locator('tbody tr th')
    console.log(await columns2.count())
    const rows2= Table2.locator('tbody tr')
    console.log(await rows2.count())
    const Bookname= await (Table2.locator('//tbody/tr[1]/td[1]')).allInnerTexts()
    const Price=await (Table2.locator('//tbody/tr[1]/td[4]')).allInnerTexts()
    console.log('The price of' + Bookname + 'is' + Price)
})

