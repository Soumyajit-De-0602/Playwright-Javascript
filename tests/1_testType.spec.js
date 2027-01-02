
const { test, expect } = require('@playwright/test');

// test.only('Verify successful login', async ({ page }) => {

//     // Step 1: Open application
//     await page.goto('https://www.saucedemo.com/');

//     // Step 2: Enter username
//     await page.locator('#user-name').fill('standard_user');

//     // Step 3: Enter password
//     await page.locator('#password').fill('secret_sauce');

//     // Step 4: Click login
//     await page.locator('#login-button').click();

//     // Step 5: Verify successful login
//     await expect(page).toHaveURL(/inventory/);

//     // Step 6: Verify products page is displayed
//     await expect(
//         page.locator('.title')
//     ).toHaveText('Products');

// });


// test.skip('Verify login with invalid password', async ({ page }) => {

//     await page.goto('https://www.saucedemo.com/');

//     await page.locator('#user-name').fill('standard_user');

//     await page.locator('#password').fill('wrong_password');

//     await page.locator('#login-button').click();

//     // Verify error message
//     await expect(
//         page.locator('[data-test="error"]')
//     ).toBeVisible();

//     await expect(
//         page.locator('[data-test="error"]')
//     ).toContainText('Username and password do not match');

// });

test('Verify login with locked out user', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('locked_out_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    // Verify error message
    await expect(
        page.locator('[data-test="error"]')
    ).toBeVisible();

    await expect(
        page.locator('[data-test="error"]')
    ).toContainText('Epic sadface: Sorry, this user has been locked out.');

    await page.locator('[class="error-button"]').click();

    await expect(page).not.toHaveTitle(/inventory/);

});

