import { Locator, Page } from "@playwright/test"

export class SignupLoginPage {

    newUserSignupTextLocator: Locator
    nameInputFieldLocator: Locator
    emailInputFieldLocator: Locator
    signUpButtonLocator: Locator

    constructor(page: Page) {
        this.newUserSignupTextLocator = page.getByRole('heading', { name: 'New User Signup!' })
        this.nameInputFieldLocator = page.getByRole('textbox', { name: 'Name' })
        this.emailInputFieldLocator = page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address')
        this.signUpButtonLocator = page.getByRole('button', { name: 'Signup' })
    }
    async verifyNewUserSignupTextVisibility(): Promise<void> {  
        await this.newUserSignupTextLocator.isVisible()
    }

    async enterName(name: string): Promise<void> {
        await this.nameInputFieldLocator.fill(name)
    }

    async enterEmail(email: string): Promise<void> {
        await this.emailInputFieldLocator.fill(email)
    }

    async clickSignUpButton(): Promise<void> {
        await this.signUpButtonLocator.click()
    }}