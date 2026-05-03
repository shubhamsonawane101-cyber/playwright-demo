import {test,expect} from "@playwright/test"

test.beforeEach("Run this before each step", async({page})=> {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Modals").click()
})

test("Dialog", async({page}) => {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Modals").click()
    await page.getByRole("button", {name:" Open Dialog "}).click()
    await expect((page.getByTestId("dialogModal")).locator('p')).toHaveText("Are you sure you want to perform this action? This is a confirmation dialog for automation testing.")
    await page.getByTestId("dialogConfirm").click()
}
)

test("Open Window", async({page}) => {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Modals").click()
    await page.getByTestId("openWindow").click()
    await page.getByTestId("windowInput").fill("Shubham")
    await page.getByTestId("windowSelect").selectOption("Option 1")
    await page.getByTestId("windowCheckbox").check()
    await page.getByTestId("windowSave").click()

})


test("Popover", async({page}) => {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Modals").click()
    await page.getByTestId("togglePopover").click()
    let a= await(page.getByTestId("popoverContent").locator('p').textContent())
    console.log(a)
    await page.getByRole("button", {name:"Close"}).click()
})

test("Toaster", async({page}) => {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Modals").click()
    await page.getByTestId("successToastr").click()
    await page.getByText("Success! Operation completed successfully.")
})

test("Tooltip", async({page}) => {
    await page.goto("https://zenetratechnologies.com/practice-app")
    await page.getByRole("button",{name:" Accept All "}).click()
    await page.getByText("Modals").click()
    await page.getByTestId("tooltipTrigger").hover
    let tooltipContent=await (page.getByTestId("tooltipContent").textContent())
    console.log(tooltipContent)
    await expect(page.getByTestId("tooltipContent")).toHaveText(" This is a tooltip that appears on hover or click. Perfect for automation testing! ")
})

test("NewTab", async({page,context}) => {
    const [NewTab]= await Promise.all([
        context.waitForEvent('page'),
        page.getByTestId("openNewTab").click()
    ]);
    await expect(NewTab).toHaveURL("https://zenetratechnologies.com/practice-app")
})


test("Open new window", async({page,context})=>{
    const [NewWindow]= await Promise.all([
        context.waitForEvent('page'),
        page.getByTestId("openNewWindow").click()
    ])
    await expect(NewWindow).toHaveURL("https://zenetratechnologies.com/practice-app")
})




test.only("open external link", async({page,context})=>{

    const [ExtLink]= await Promise.all([
        context.waitForEvent('page'),
        page.getByTestId('openExternalLink').click()
    ])
    await expect(ExtLink).toHaveURL("https://playwright.dev/")
})


// const [newpgae] = await Promise.all([
//     context.waitForEvent('page'),
//     page.getByTestId("").click()
// ])
// await expec(newpage).toHaveURL


// test("new tab", async({page})=> {

//     const [newpage]= await Promise.all([
//         context.waitForEvent('page'),
//         page.getByTestId("").click()

//     ])
//     await expect(newpage).toHaveURL()
// })


test("New tab handling", async({page,context})=>{
    const [newTab]= await Promise.all([
        context.waitForEvent('page'),
        page.getByTestId("").click()
    ])

})



test("external link", async({page, context})=> {
    const [NewTab]= await Promise.all([
        context.waitForEvent("page"),
        page.getByTestId(" ").click()
    ])
    await expect(NewTab).toHaveURL("")
})



