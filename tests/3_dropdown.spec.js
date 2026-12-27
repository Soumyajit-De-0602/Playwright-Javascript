const { test, expect } = require('@playwright/test');

test('Verify dropdowns ', async ({ page }) => {

    await page.goto('https://letcode.in/dropdowns')

    await page.locator('#fruits').selectOption({value: "2"})  //select using value
    await expect(page.locator("//*[@class='text-sm font-medium']")).toContainText("Orange")  //assert partial text

    await page.locator('#superheros').selectOption(['The Avengers', 'Captain America', 'Wolverine']) //select multiple options
    await expect(page.locator("//*[@class='text-sm font-medium']").nth(1)).toContainText("The Avengers")
    await expect(page.locator("//*[@class='text-sm font-medium']").nth(1)).toContainText("Wolverine")

    await page.locator('#lang').selectOption({label: "Swift"}) //select using visible text
    await expect(page.locator('[class="text-sm font-medium"]').nth(2)).toHaveText("You have selected Swift") //assert complete text


    //Find all options in dropdown
    const languages = await page.locator('#lang').allTextContents()
    console.log("Languages are: "+languages)

    //Traverse in all options in a dropdown
    let id = await page.$('#lang') //$ initiates a string
    let options = await id.$$('option') //$$ initiates an array. Find all option arrays

    for(let i=0;i<options.length; i++){
        let value = await options[i].textContent()
        console.log("Language found is: "+value)
        if(value==="Swift")
            break
    }
}
)