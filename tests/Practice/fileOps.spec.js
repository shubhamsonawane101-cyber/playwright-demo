import {test,expect} from "@playwright/test"

test("Single file upload", async({page})=> {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("File Ops").click()

    const file1= page.getByTestId('browseSingleFile')
    await file1.scrollIntoViewIfNeeded()
    const file2= page.locator('input[type="file"]').first()
    await file2.setInputFiles('test data/sampletxt.txt')
    await expect(page.getByTestId('removeSingleFile')).toBeVisible()

    //await expect(page.getByTestId('removeSingleFile')).toBeVisible()
})


test("Multiple files upload", async({page})=>{
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("File Ops").click()

    const file3= page.getByTestId("browseMultipleFiles")
    await file3.scrollIntoViewIfNeeded()
    const file4= page.locator('input[type="file"]').last()
    await file4.setInputFiles(['test data/sampletxt.txt','test data/secondfile.txt'])
    await expect(page.getByTestId("removeMultipleFile-0")).toBeVisible()
    await expect(page.getByTestId("removeMultipleFile-1")).toBeVisible()
})



test("PDF ile download",async({page})=>{
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("File Ops").click()
    await page.pause()
    const fileDownload= page.waitForEvent('download')
    await page.getByTestId("downloadSamplePdf").click()
    const pdfdownload= await fileDownload
    expect(pdfdownload.suggestedFilename()).toContain('.pdf')
    expect(pdfdownload).toBeTruthy()
})


test("CSV ile download",async({page})=>{
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("File Ops").click()
    //await page.pause()
    const csvFilePromise= page.waitForEvent('download')
    await page.getByTestId("downloadSampleCsv").click()
    const csvFileDownload= await csvFilePromise
    expect(csvFileDownload.suggestedFilename()).toContain('csv')
    expect(csvFileDownload).toBeTruthy()
})

test("Text file download", async({page})=>{
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("File Ops").click()    
    const txtFilePromise= page.waitForEvent('download')
    await page.getByTestId("downloadSampleTxt").click()
    page.setDefaultTimeout(5000)
    const txtFileDownload= await txtFilePromise
    expect(txtFileDownload.suggestedFilename()).toContain('txt')
})

test("JSON download", async({page})=>{
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("File Ops").click() 
    const JSONPromise= page.waitForEvent('download')
    page.setDefaultTimeout(9000)
    await page.getByTestId("downloadSampleJson").click()
    const JSONDownload= await JSONPromise
    expect (JSONDownload.suggestedFilename()).toContain("json")
})

test.only("File upload", async({page})=>{
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("File Ops").click() 
    await page.locator('input[type="file"]').first().setInputFiles("test data/sampletxt.txt")
    await page.getByTestId('browseSingleFile').click()
    await expect(page.locator('div[class="toastr-message"]')).toHaveText('File "sampletxt.txt" selected!')
    await expect(page.getByTestId("removeSingleFile")).toBeVisible()
})

