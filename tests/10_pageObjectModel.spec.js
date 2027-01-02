const { test, expect } = require('@playwright/test');
const LoginPage = require("../pages/loginPage") //do not use same name ex: loginPage for both const and the init. I have used LoginPage for const and loginPage for the init. Else it will be unable to fetch the exact class and fall in error loop with error unable to read the page file.
const ProductsPage = require("../pages/productsPage")
const testdata = require("../testlogin.json");

test('Verify successful login', async ({ page }, testInfo) => { //testInfo added to add taken snaps into report

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page)

    await loginPage.goToLoginPage()
    await loginPage.loginToApplication(testdata.username, testdata.password, testInfo)
    await productsPage.addProductsToCart(testInfo)

    await page.waitForTimeout(3000)

})