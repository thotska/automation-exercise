import {test} from "@playwright/test"
import { Homepage } from "../pages/homepage"


test("Homepage should display main title and sign in button", async ({ page }) => {
    let homepage = new Homepage(page)
    await page.goto('https://automationexercise.com/')
    await homepage.verifyMainTitleVisibility()
    await homepage.clickSignInLoginButton()
})