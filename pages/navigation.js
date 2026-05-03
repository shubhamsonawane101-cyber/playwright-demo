class Navigation{
    constructor(page){
        this.page=page
        this.openURL= page.goto("https://zenetratechnologies.com/practice-app")
        this.acceptCookies= page.getByRole("button",{name:" Accept All "})
        this.Gridform= page.getByText("Grid Forms")
    }
    async openGridForm(){
        await this.openURL
        await this.acceptCookies.click()
        await this.Gridform.click()
    }
}

export {Navigation}
