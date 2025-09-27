import { expect, Locator, Page } from "@playwright/test"

export class Homepage {
    verifyLoggedInAsUsernameTextVisibility(arg0: string) {
        throw new Error('Method not implemented.')
    }

    mainTitle: Locator
    signInLoginButton: Locator
    deleteAccountButton: Locator
    verificationLoggedInAsUsernameLocator: Locator

    constructor(page: Page) {
        this.mainTitle = page.getByRole('heading', { name: 'AutomationExercise' })
        this.signInLoginButton = page.getByRole('link', { name: ' Signup / Login' })
        this.deleteAccountButton = page.getByRole('link', { name: ' Delete Account' })
        this.verificationLoggedInAsUsernameLocator = page.getByRole('listitem').filter({ hasText: 'Logged in as eterte@gmail' })
    }

   async verifyMainTitleVisibility(): Promise<void> {
       await expect(this.mainTitle).toBeVisible()
    }

    async clickSignInLoginButton(): Promise<void> {
        await this.signInLoginButton.click()
    }
    async verificationUsernameVisibility(email: string): Promise<void> {
        await expect (this.verificationLoggedInAsUsernameLocator.innerText()).toContain(email)
    }
    async clickDeleteAccountButton(): Promise<void> {
        await this.deleteAccountButton.click()
    }

}