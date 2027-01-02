class loginPage{

    constructor(page)
    {
        this.page = page
        this.username = page.getByPlaceholder("Username")
        this.password = page.locator("#password")
        this.loginButton = page.locator('[name="login-button"]')
    }

    async goToLoginPage(){
        await this.page.goto('https://www.saucedemo.com/')
    }

    async loginToApplication(u_name, pass, testInfo){
        await this.username.fill(u_name)
        await this.password.fill(pass)
        const Login = await this.page.screenshot({ path: './screenshots/LoginDetails.png', fullPage: true });
        await testInfo.attach('Login Details', { body: Login, contentType: 'image/png' }); //attach snap to report
        await this.loginButton.click()
    }
}

module.exports=loginPage