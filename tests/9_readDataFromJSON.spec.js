const { test, expect } = require('@playwright/test');
const testdata = require("../testdata.json");

test.describe('Data driven test', function()
{
    for(const data of testdata)
        {
            test.describe(`Login with different users ${data.id}`, function()
            {
                    test(`Read test data from JSON`, async ({page}) => {

                        await page.goto('https://www.saucedemo.com/')

                        await page.getByPlaceholder("Username").fill(data.username, {delay:100})
                        await page.locator("#password").fill(data.password, {delay:100}) //locator: id
                        await page.locator('[name="login-button"]').click() //locator type: CSS

                    }
                    )
            })
        }
}
)