const { test, expect } = require('@playwright/test');

test('Verify mousehover ', async ({ page }) => {

    await page.goto("https://www.amazon.in/mobile-phones/b/?ie=UTF8&node=1389401031&ref_=nav_cs_mobiles")

    await page.getByText('Mobiles & Accessories').nth(2).hover()
    await page.getByText("Screen guards").click()

    expect(await page.locator("//*[@id='searchDropdownBox']/option").first()).toContainText("Mobile Screen Guards")

}
)