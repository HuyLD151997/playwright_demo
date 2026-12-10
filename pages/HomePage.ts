import { Locator, Page } from "@playwright/test"

export class HomePage {
    // liệt kê các phần tử
    readonly logo: Locator
    readonly icon: Locator
    readonly city: Locator
    page: Page

    constructor(page: Page) {
        this.page = page
        this.logo = page.getByAltText('Cyber Logo')
        this.icon = page.locator('//img[@src="https://cdn-icons-png.flaticon.com/512/6596/6596121.png"]')
        this.city = page.locator('a[href^="/rooms/"]')
    }

    open = async (): Promise<void> => {
        await this.page.goto('https://demo5.cybersoft.edu.vn')
    }

    checkHeading = async (): Promise<boolean> => {
        let heading1 = this.page.getByRole('heading', { level: 1, name: 'Ở bất cứ đâu', exact: true })
        let isVisible = false
        if (await heading1.isVisible()) {
            isVisible = true
        }
        return isVisible
    }

    // Kiểm tra display menu
    checkHomeMenu = async (): Promise<boolean> => {
        const menuList = ["Home", "About", "Services", "Pricing", "Contact"]
        let isVisible = false
        for (const menu of menuList) {
            let menuLocator = this.page.getByRole('link', { name: menu, exact: true })
            if (await menuLocator.isVisible()) {
                isVisible = true
            }
        }
        return isVisible
    }


    // kiểm tra display của logo, icon, city
    checkHomePage = async (): Promise<boolean> => {
        let isVisible = false
        if (await this.logo.isVisible) {
            isVisible = true
        }
        if (await this.icon.isVisible) {
            isVisible = true
        }
        if (await this.city.first().isVisible) {
            isVisible = true
        }
        return isVisible
    }

    checkCity = async (): Promise<boolean> => {
        let isVisible = false
        let cityLocatorList = await this.city.all()
        for (const city of cityLocatorList) {
            let cityName = await city.textContent()
            let cityAttributes = await city.evaluate(el => el.getAttributeNames())
            let cityHref = await city.getAttribute('href')
        }
        return true
    }

    checkHomeButton = async (): Promise<boolean> => {
        let isVisible = false
        let loaiNoiO = this.page.getByRole('button', { name: 'loại nơi ở' })
        if (await loaiNoiO.isVisible) {
            isVisible = true
        }
        return isVisible
    }
}