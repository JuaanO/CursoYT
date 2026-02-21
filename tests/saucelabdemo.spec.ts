import { test, expect } from "@playwright/test";
import { LoginPage } from "./pageObjects/loginPage";

test('Purchase a item ', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    const loginPage = new LoginPage(page);
    await loginPage.fillUsername('standard_user');
    await loginPage.fillPassword('secret_sauce');
    await loginPage.clickLogin();
    await loginPage.checkSuccesfullLogin();

    const itemsContainer = await page.locator('//*[@class="inventory_item"]').all();
    const randomIndex = Math.floor(Math.random() * itemsContainer.length);
    const randomItem = itemsContainer[randomIndex];

    const expectName = await randomItem.locator('.inventory_item_name').innerText();
    const expectDescription = await randomItem.locator('.inventory_item_desc').innerText();
    const expectPrice = await randomItem.locator('.inventory_item_price').innerText();
    
    //console.log("Nombre: "+expectName,"\nDescripcion: " + expectDescription, "\nPrice: "+expectPrice);
    console.log(`Nombre: ${expectName} \nDescripcion: ${expectDescription} \nPrice: ${expectPrice}`);
    
    await randomItem.getByRole('button', {name: "Add to cart"}).click();
    console.log(itemsContainer.length);
    
    for (let i = 0; i < randomIndex; i++) { 
        const currentItem = itemsContainer[i];
        await currentItem.getByRole('button', { name: "Add to cart" }).click();
    }
    
    await page.locator('//*[@id="shopping_cart_container"]').click();

    await expect(page.getByRole('button', {name: 'Checkout'})).toBeVisible();

    //const actualName = await page.locator('.inventory_item_name').innerText();
    //const actualDesciption = await page.locator('.inventory_item_desc').innerText();
    //const actualPrice = await page.locator('.inventory_item_price').innerText();

    await page.getByRole('button', {name: 'Checkout'}).click();
    //console.log(`Nombre: ${actualName} \nDescripcion: ${actualDesciption} \nPrice: ${actualPrice}`);

    const name = await page.getByRole('textbox', {name: 'First Name'}).fill('Juan Jose');
    const lastName = await page.getByRole('textbox', {name: 'Last Name'}).fill('Estrella');
    const postalCode = await page.getByRole('textbox', {name: 'Zip/Postal Code'}).fill('28004');


    const button = await page.getByRole('button', {name: 'Continue'}).click();

    await page.getByRole('button', {name: 'Finish'}).click();

    await expect(page.getByRole('heading', {name: 'Thank you for your order!'})).toBeVisible();
    //await page.pause();

})

test('Only login users', async ({ page }, testInfo) =>{
    
    await page.goto('https://www.saucedemo.com/');

    const loginPage = new LoginPage(page);
    await loginPage.fillUsername('problem_user');
    await page.screenshot({path: 'screenshots/username.png'});
    await loginPage.fillPassword('secret_sauce');

    await testInfo.attach('Password',{
        body: await page.screenshot(),
        contentType: 'image/png'
        
    })
    await loginPage.clickLogin();
    await page.screenshot({path: 'screenshots/login.png', fullPage:true});
    await loginPage.checkSuccesfullLogin();

})

test('Login con una funcion', async ({ page }) =>{
    
    await page.goto(process.env.URL);

    const loginPage = new LoginPage(page);
    await loginPage.loginWithCredentials('problem_user', 'secret_sauce');
    await loginPage.checkSuccesfullLogin();

})