import{ expect, Page, Locator }  from "@playwright/test"


export class AccountDeletedVerificationPage{

   accountDeletedTextLocator: Locator
   continueButtonLocator: Locator

   constructor(page: Page) {
       this.accountDeletedTextLocator = page.getByRole('heading', { name: 'Account Deleted!' })
       this.continueButtonLocator = page.getByRole('link', { name: 'Continue' })
   }

   async verifyAccountDeletedText(): Promise<void> {
       await expect(this.accountDeletedTextLocator.innerText()).toContain('ACCOUNT DELETED!')
   }

   async clickContinueButton(): Promise<void> {
       await this.continueButtonLocator.click()
   }
}