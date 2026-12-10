import { Locator, Page } from "@playwright/test";

interface RegisterInfo {
    name: string
    email: string
    password: string
    phone: string
    birthday: string
    gender: string
}

export class RegisterPage {
    readonly page: Page
    readonly userMenuIcon: Locator
    readonly dialog: Locator
    readonly nameInput: Locator
    readonly emailInput: Locator
    readonly passwordInput: Locator
    readonly phoneInput: Locator
    readonly birthdayInput: Locator
    readonly genderSelect: Locator
    readonly registerBtn: Locator
    readonly registerMenuIttem: Locator

    constructor(page: Page) {
        this.page = page
        this.userMenuIcon = page.locator('nav button:has(img)')
        this.registerMenuIttem = page.getByRole('button', { name: 'Đăng ký' })
        this.dialog = page.getByRole('dialog')
        this.nameInput = this.dialog.getByLabel('Name')
        this.emailInput = this.dialog.getByLabel('Email')
        this.passwordInput = this.dialog.getByLabel('Password')
        this.phoneInput = this.dialog.getByLabel('Phone number')
        this.birthdayInput = this.dialog.getByPlaceholder('Chọn ngày sinh')
        this.genderSelect = this.dialog.getByLabel('Gender')
        this.registerBtn = this.dialog.getByRole('button', { name: 'Đăng ký' })
    }

    open = async (): Promise<void> => {
        await this.page.goto('https://demo5.cybersoft.edu.vn/')
    }

    openRegisterPopup = async (): Promise<void> => {
        await this.userMenuIcon.click()
        await this.registerMenuIttem.click()
    }

    createData = (): RegisterInfo => {
        return {
            name: 'Eden Le',
            email: `test_${Date.now()}@gmail.com`,
            password: 'Test@123',
            phone: '1234567890',
            birthday: '10/05/1997',
            gender: 'Nam'
        }
    }

    register = async (): Promise<void> => {
        let data = this.createData()
        await this.nameInput.fill(data.name)
        await this.emailInput.fill(data.email)
        await this.passwordInput.fill(data.password)
        await this.phoneInput.fill(data.phone)
        await this.birthdayInput.click()
        await this.birthdayInput.fill(data.birthday)
        await this.birthdayInput.press('Enter')
        await this.genderSelect.click()
        await this.page.getByTitle(data.gender).click()
        await this.registerBtn.click()
    }
}