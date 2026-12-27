const { test, expect } = require('@playwright/test');

test('Verify iframes ', async ({ page }) => {

    await page.goto("https://docs.oracle.com/javase/8/docs/api/")

    const iframe = await page.frameLocator("//frame[@name='packageListFrame']")
    await iframe.getByText("java.awt.color").click()

    await page.waitForTimeout(3000)

    const iframe2 = await page.frameLocator("//frame[@name='packageFrame']")
    await iframe2.getByText("ICC_ColorSpace").click()

    await page.waitForTimeout(3000)

}
)