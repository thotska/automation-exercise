import { Locator, Page, expect }  from "@playwright/test"

export class CreateNewAccountPage {
    enterAccountInformationTextLocator: Locator
    titleMrCheckBoxLocator: Locator
    titleMrsCheckBoxLocator: Locator
    nameInputFieldLocator: Locator
    passwordInputFieldLocator: Locator
    daysDropdownLocator: Locator
    monthsDropdownLocator: Locator
    yearsDropdownLocator: Locator
    firstNameInputFieldLocator: Locator
    lastNameInputFieldLocator: Locator
    address1InputFieldLocator: Locator
    countryDropdownLocator: Locator
    stateInputFieldLocator: Locator
    cityInputFieldLocator: Locator
    zipCodeInputFieldLocator: Locator
    mobileNumberInputFieldLocator: Locator
    createAccountButtonLocator: Locator


    constructor(page: Page) {
        this.enterAccountInformationTextLocator = page.getByText('Enter Account Information')
        this.titleMrCheckBoxLocator = page.getByRole('radio', { name: 'Mr.' })
        this.titleMrsCheckBoxLocator = page.getByRole('radio', { name: 'Mrs.' })
        this.nameInputFieldLocator = page.getByRole('textbox', { name: 'Name *', exact: true })
    
        this.passwordInputFieldLocator = page.getByRole('textbox', { name: 'Password *' })
        this.daysDropdownLocator = page.locator('select[id="days"]')
        this.monthsDropdownLocator = page.locator('select[id="months"]')
        this.yearsDropdownLocator = page.locator('select[id="years"]');
        this.firstNameInputFieldLocator = page.getByRole('textbox', { name: 'First name *' })
        this.lastNameInputFieldLocator = page.getByRole('textbox', { name: 'Last name *' })
        this.address1InputFieldLocator = page.getByRole('textbox', { name: 'Address * (Street address, P.' })
        this.countryDropdownLocator = page.locator('select[id="country"]');
        this.stateInputFieldLocator = page.getByRole('textbox', { name: 'State *' })
        this.cityInputFieldLocator = page.getByRole('textbox', { name: 'City * Zipcode *' })
        this.zipCodeInputFieldLocator = page.locator('#zipcode')
        this.mobileNumberInputFieldLocator = page.getByRole('textbox', { name: 'Mobile Number *' })
        this.createAccountButtonLocator = page.getByRole('button', { name: 'Create Account' })
    }

    async verifyEnterAccountInformationTextVisibility(): Promise<void> {  
        await this.enterAccountInformationTextLocator.isVisible()
    }
    async selectTitleMrs(): Promise<void> {
        await this.titleMrsCheckBoxLocator.check()
    }
    async fillValidInformation(name: string, password: string,
         firstName: string, lastName: string, address: string, state: string, 
         city: string, zipCode: string, mobileNumber: string, day: string, month: string, year: string): Promise<void> {

        await this.nameInputFieldLocator.fill(name)
    
        await this.passwordInputFieldLocator.fill(password)     
        await this.daysDropdownLocator.selectOption('12')
        await this.monthsDropdownLocator.selectOption('December')
        await this.yearsDropdownLocator.selectOption('1998')
        await this.firstNameInputFieldLocator.fill(firstName)
        await this.lastNameInputFieldLocator.fill(lastName)
        await this.address1InputFieldLocator.fill(address)
        await this.countryDropdownLocator.selectOption('United States')
        await this.stateInputFieldLocator.fill(state)
        await this.cityInputFieldLocator.fill(city)
        await this.zipCodeInputFieldLocator.fill(zipCode)
        await this.mobileNumberInputFieldLocator.fill(mobileNumber)
    }
    async clickCreateAccountButton(): Promise<void> {
        await this.createAccountButtonLocator.click()
    }

}