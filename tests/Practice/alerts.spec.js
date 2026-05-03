import {test,expect} from "@playwright/test"

test.beforeEach("Run this before each step", async({page})=> {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Modals").click()
})

// test("Simple Alert", async({page})=> {
// page.on('dialog', async mydialog =>{
//     await expect (mydialog.type()).toContain("alert")
//     await expect(mydialog.message()).toContain("This is a simple JavaScript alert!")
//     await mydialog.accept()
// });
//     await page.getByTestId('simpleAlert').click();
// });


test("Simple Alert", async({page}) => {
    page.on('dialo', async mydialog => {
        await mydialog.accept()
    })
    await page.getByTestId('simpleAlert').click();
})

test("confirm alert", async({page})=>{
    
    page.on('dialog',async mydialog1 =>{
        await mydialog1.dismiss()
    })
    await page.getByTestId("confirmAlert").click()
})

test("Prompt alert", async({page})=>{
    await page.pause()
    page.on("dialoge", async mydialog2 => {
        await mydialog2.accept("Shubham")
    })
    await page.getByTestId("promptAlert").click()
})



test("Simple alert", async ({page})=> {
    page.on("dialog", async(mydialog22)=> {        
        await mydialog22.accept()
    })
    await page.getByTestId("simpleAlert").click()
})

test("Confirm Alert", async({page})=> {
    
    page.on("dialog", async(mydialog23)=> {
        expect(mydialog23.message()).toContain("Do you want to continue? Click OK or Cancel to test Playwright dialog handling.")
        await mydialog23.accept()
        
    })
    await page.getByTestId("confirmAlert").click()
})


test.only("Prompt alert1", async({page})=> {
    page.on("dialog", async(mydialog24) => {
        await mydialog24.accept("Shubhm")
        console.log(mydialog24.defaultValue())
    })
    await page.getByTestId("promptAlert").click()
})



test("Simple Alert", async({page})=> {

    page.on('dialog', async(mydialog)=> {
        await mydialog.accept()
        await expect (mydialog.type()).toContain("alert")
    })
    await page.getByTestId(" ").click()
}

)



test("Prompt alert", async({page})=> {
    page.on('daioge',async(mydialog) => {

        await mydialog.accept()

    })
    await page.getByTestId(" ").click()
}
)