import {test} from '@playwright/test'
import { Homepage } from '../pages/homepage'    
import {SignupLoginPage} from '../pages/signInPage'
import {CreateNewAccountPage} from '../pages/createNewAccountPage'
import {CreateNewAccountPage as AccountCreatedVerificationPage} from '../pages/accountCreatedVerificationPage'

test('Account Created Verification Page should display name and delete account button: user is able to delete account', async ({ page }) => {
    let homepage = new Homepage(page)
    let signInPage = new SignupLoginPage(page)
    let createNewAccountPage = new CreateNewAccountPage(page)
    let accountCreatedVerificationPage = new AccountCreatedVerificationPage(page)
    await page.goto('https://automationexercise.com/')
    await homepage.clickSignInLoginButton()
    await signInPage.enterName('Tania')
    await signInPage.enterEmail('tanirfgnstra@exampfsjjsle.com')    
    await signInPage.clickSignUpButton()
    await createNewAccountPage.verifyEnterAccountInformationTextVisibility()
    await createNewAccountPage.selectTitleMrs()
    await createNewAccountPage.fillValidInformation('Tania', 'password', 'Tania', 'Smith', '123 Main St', 'California', 'Los Angeles', '90001', '1234567890', '01', 'January', '1990')
    await createNewAccountPage.clickCreateAccountButton()
    await accountCreatedVerificationPage.verifyAccountCreatedTextVisibility()
    await accountCreatedVerificationPage.clickContinueButton()
    await homepage.verifyLoggedInAsUsernameTextVisibility('Tania')
    await homepage.clickDeleteAccountButton()
})