import { expect, test } from "../fixtures/fixtures";
import * as allure from "allure-js-commons";

test.describe('Login', () => {
    test.beforeEach(async ({ loginPage }) => {
        await allure.epic("Website")
        await allure.feature("Login Feature")
        await allure.story("Login Page")
        await allure.severity("high")
        await test.step("Mở brower", async () => {
            await loginPage.open()
        })
        await loginPage.openLoginPopup()
    })

    test("Login thành công", async ({ loginPage }) => {
        await loginPage.login('admin@gmail.com', '123456')
        await expect(loginPage.userMenuIcon).toContainText('admin')
    })
})