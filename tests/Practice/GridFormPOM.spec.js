import {test,expect} from "@playwright/test"
import { Navigation } from "../../pages/navigation.js"
import { GridForm } from "../../pages/GridForm.js"

test("Grid form POM", async({page})=> {
    const navigation= new Navigation(page)
    await navigation.openGridForm()
    const gridForm= new GridForm(page)
    await gridForm.fillForm()
    await gridForm.submitForm()
    await expect(gridForm.successMessage).toBeVisible()
})
