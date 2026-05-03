class GridForm{
    constructor(page) {
    this.page= page
    this.firstNameInput= page.locator('#firstName')
    this.lastNameInput=  page.getByLabel("Last Name *")
    this.emailAddressInput=  page.getByPlaceholder("Enter email address (e.g., user@example.com)")
    this.countryInput=  page.getByTestId("country")
    this.city=  page.getByLabel("City *")
    this.jobRole= page.getByTestId("jobRole")
    this.experienceInput= page.locator("#experience")
    this.submitButtonawait = page.getByRole("button", {name:" Submit "})
    this.successMessage= page.getByText("Grid form submitted successfully!")
    }
    async fillForm(data){
        await this.firstNameInput.fill("Shubham")
        await this.lastNameInput.fill('Sonawane')
        await this.emailAddressInput.fill("abc@hmail.com")
        await this.countryInput.selectOption("India")
        await this.city.selectOption("Mumbai")
        await this.jobRole.fill("Sof engg")
        await this.experienceInput.selectOption("0-1 years")
    }
    async submitForm(){
        await this.submitButtonawait.click()
    }
}

export {GridForm}