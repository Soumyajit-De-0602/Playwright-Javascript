const { test, expect } = require('@playwright/test');

test('Verify alerts', async ({ page }) => {

    //Alerts are automatically handled by playwright. 
    //Only code is needed when need to capture something in the alerts

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on('dialog', async (dialogWindow) => {
        
        expect(dialogWindow.type()).toContain("alert")
        expect(dialogWindow.message()).toContain("I am a JS Alert")

        dialogWindow.accept()
        }
    )

    await page.locator("//button[text()='Click for JS Alert']").click()
}
)

test('Verify confirm', async ({ page }) => {

    //Alerts are automatically handled by playwright. 
    //Only code is needed when need to capture something in the alerts

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    //Accept alert
    page.on('dialog', async (dialogWindow) => {
        
        expect(dialogWindow.type()).toContain("confirm")
        expect(dialogWindow.message()).toContain("I am a JS Confirm")

        dialogWindow.accept()
        }
    )

    await page.locator("//button[text()='Click for JS Confirm']").click()

}
)

test('Verify dismiss', async ({ page }) => {

    //Alerts are automatically handled by playwright. 
    //Only code is needed when need to capture something in the alerts

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")


    //Dismiss alert
    page.on('dialog', async (dialogWindow) => {
        
        expect(dialogWindow.type()).toContain("confirm")
        expect(dialogWindow.message()).toContain("I am a JS Confirm")

        dialogWindow.dismiss()
        }
    )

    await page.locator("//button[text()='Click for JS Confirm']").click()

}
)

test('Verify prompt', async ({ page }) => {

    //Alerts are automatically handled by playwright. 
    //Only code is needed when need to capture something in the alerts

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    //Accept alert
    page.on('dialog', async (dialogWindow) => {
        
        expect(dialogWindow.type()).toContain("prompt")
        expect(dialogWindow.message()).toContain("I am a JS prompt")

        await dialogWindow.accept("Soumyajit")
        }
    )

    await page.locator("//button[text()='Click for JS Prompt']").click()

    await page.waitForTimeout(5000)

}
)