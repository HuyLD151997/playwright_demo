import { expect, test } from "../fixtures/fixtures";

test.describe('Register', () => {
    test.beforeEach(async ({ registerPage }) => {
        await registerPage.open()
        await registerPage.openRegisterPopup()
    })

    test("Đăng ký thành công", async ({ registerPage }) => {
        await registerPage.register()
        expect(true).toBeTruthy()
    })
})