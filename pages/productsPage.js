const { expect } = require('@playwright/test');
class productsPage{

    constructor(page)
    {
        this.page = page
        this.title = page.locator('[class="title"]')
        this.add_btn1 = page.locator("//*[@class='btn btn_primary btn_small btn_inventory ']").first()
        this.add_btn3 = page.getByRole('button', { name: 'Add to cart' }).nth(3)
        this.goToCart = page.locator('[data-test="shopping-cart-link"]')
    }

    async addProductsToCart(testInfo){
        await expect(this.title).toContainText("Products")
        await this.add_btn1.click()
        await this.add_btn3.click()
        const added = await this.page.screenshot({ path: './screenshots/AddedToCart.png', fullPage: true });
        await testInfo.attach('Added To Cart', { body: added, contentType: 'image/png' }); //Attach snap to report
        await this.goToCart.click()
        const cart = await this.page.screenshot({ path: './screenshots/CartDetails.png', fullPage: true });
        await testInfo.attach('Cart Details', { body: cart, contentType: 'image/png' });
    }
}

module.exports=productsPage