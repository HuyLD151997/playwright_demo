import { expect, test } from "../fixtures/fixtures";

test("Kiểm tra xuất hiện logo, icon, city", async ({ homePage }) => {
    await homePage.open()
    const isVisible = await homePage.checkHomePage()
    expect(isVisible).toBeTruthy()
})

test("Kiểm tra display các menu trên page Home", async ({ homePage }) => {
    await homePage.open()
    const isVisible = await homePage.checkHomeMenu()
    expect(isVisible).toBeTruthy()
})

test("Kiểm tra display h1", async ({ homePage }) => {
    await homePage.open()
    const isVisible = await homePage.checkHeading()
    expect(isVisible).toBeTruthy()
})

test("Kiểm tra các thành phố trên home page", async ({ homePage }) => {
    await homePage.open()
    const isVisible = await homePage.checkCity()
    expect(isVisible).toBeTruthy()
})

test("Kiểm tra nút", async ({ homePage }) => {
    await homePage.open
    const isVisible = await homePage.checkHomeButton()
    expect(isVisible).toBeTruthy()
})