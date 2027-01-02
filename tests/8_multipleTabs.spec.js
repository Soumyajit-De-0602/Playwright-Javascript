const { test, expect } = require('@playwright/test');

test('Verify multiple tabs', async ({ browser }) => {

    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.waitForLoadState() //wait till the fill state i.e. APIs are loaded completely

    const [newPage] = await Promise.all
    (
        [
            context.waitForEvent("page") ,

            page.locator('(//a[contains(@href,"facebook")])[1]').click()
        ]
    )

    expect(newPage).toHaveURL("https://www.facebook.com/groups/256655817858291")

    await newPage.locator('[name="email"]').nth(1).fill("test@test.com")
    await newPage.waitForTimeout(3000)
    await newPage.close()
    await page.locator('[name="email1"]').fill("newemail@email.com")
    await page.waitForTimeout(3000)
    await page.close()


    

}
)