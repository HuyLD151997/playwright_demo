import { Locator, Page } from "@playwright/test";

export class LoginPage {
    readonly page: Page
    readonly userMenuIcon: Locator
    readonly loginMenuItem: Locator
    readonly dialog: Locator
    readonly emailInput: Locator
    readonly passwordInput: Locator
    readonly loginBtn: Locator

    constructor(page: Page) {
        this.page = page
        this.userMenuIcon = page.locator('nav button:has(img)')
        this.loginMenuItem = page.getByRole('button', { name: 'Đăng nhập' })
        this.dialog = page.getByRole('dialog')
        this.emailInput = this.dialog.getByLabel('Email')
        this.passwordInput = this.dialog.locator('input#password')
        this.loginBtn = this.dialog.getByRole('button', { name: 'Đăng nhập' })
    }

    open = async (): Promise<void> => {
        await this.page.goto('https://demo5.cybersoft.edu.vn/')
    }

    openLoginPopup = async (): Promise<void> => {
        await this.userMenuIcon.click()
        await this.loginMenuItem.click()
    }

    login = async (email: string, password: string): Promise<void> => {
        await this.emailInput.fill(email)
        await this.passwordInput.fill(password)
        await this.loginBtn.click()
    }
}