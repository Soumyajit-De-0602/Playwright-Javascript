const { test, expect } = require('@playwright/test');

test('Verify successful login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.getByPlaceholder("Username").fill("standard_user", {delay:100})
    await page.locator("#password").fill("secret_sauce", {delay:100})
    await page.locator('[name="login-button"]').click()
    await expect(page.locator('[class="title"]')).toContainText("Products")

    await page.waitForTimeout(3000)

    await page.locator("//*[@class='btn btn_primary btn_small btn_inventory ']").first().click()
    await page.locator("//*[@class='btn btn_primary btn_small btn_inventory ']").nth(3).click()

    await page.waitForTimeout(3000)

    await page.locator('[data-test="shopping-cart-link"]').click()

    await page.waitForTimeout(3000)

    

})