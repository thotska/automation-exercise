import test from "@playwright/test"
import { Homepage } from "../pages/homepage"
import {SignupLoginPage} from "../pages/signInPage"

test("Sign in page should display New User Signup text and allow user to enter name and email", async ({ page }) => {
    let homepage = new Homepage(page)
    let signInPage = new SignupLoginPage(page)
    await page.goto('https://automationexercise.com/')
    await homepage.clickSignInLoginButton()
    await signInPage.verifyNewUserSignupTextVisibility()
    await signInPage.enterName('Tania')
    await signInPage.enterEmail('tania@example.com')    
    await signInPage.clickSignUpButton()
})