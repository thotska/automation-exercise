import { Locator, Page } from "@playwright/test"


 export class CreateNewAccountPage{
    selectTitleMrs() {
        throw new Error('Method not implemented.')
    }
    fillValidInformation() {
        throw new Error('Method not implemented.')
    }

    accountCreatedTextLocator: Locator
    continueButtonLocator: Locator

    constructor(page: Page) {
        this.accountCreatedTextLocator = page.getByRole('heading', { name: 'Account Created!' })
        this.continueButtonLocator = page.getByRole('link', { name: 'Continue' })
    }

    async verifyAccountCreatedTextVisibility(): Promise<void> {  
        await this.accountCreatedTextLocator.isVisible()
    }       
    async clickContinueButton(): Promise<void> {
        await this.continueButtonLocator.click()
    }

 }