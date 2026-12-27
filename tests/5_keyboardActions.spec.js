const { test, expect } = require('@playwright/test');

test('Verify keyboard actions ', async ({ page }) => {

    await page.goto("https://www.google.com")
    await page.locator('textarea[name="q"]').focus() //Focus on the locator
    await page.locator('textarea[name="q"]').click()

    await page.keyboard.type("playwright course!")

    await page.waitForTimeout(5000)

    await page.keyboard.press("ArrowLeft")
    await page.keyboard.down("Shift") //Keys the button pressed until up is written
    for(let i=0;i<6;i++){
        await page.keyboard.press("ArrowLeft")
    }
    await page.waitForTimeout(3000)
    await page.keyboard.up("Shift")

    await page.keyboard.press("Backspace")
    await page.keyboard.press("Enter")

}
)