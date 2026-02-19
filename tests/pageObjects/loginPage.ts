import { expect, Locator, Page } from "@playwright/test";


export class LoginPage {

    private readonly usernameTextbox: Locator;
    private readonly passwordTextbox: Locator;
    private readonly loginButton: Locator;
    private readonly shopingCartIcon: Locator;

    constructor(page: Page){
        this.usernameTextbox = page.getByRole('textbox', {name: 'Username'});
        this.passwordTextbox = page.getByRole('textbox', {name: 'Password'});
        this.loginButton = page.getByRole('button', {name: 'Login'});
        this.shopingCartIcon = page.getByRole('link', {name: 'Sauce Labs Backpack'}).first();
        
    }

    async fillUsername (username:string){
        await this.usernameTextbox.fill(username);
    }

    async fillPassword (password:string){
        await this.passwordTextbox.fill(password);
    }

    async clickLogin (){
        await this.loginButton.click();
    }

    async loginWithCredentials (username:string, password:string){
        await this.usernameTextbox.fill(username);
        await this.passwordTextbox.fill(password);
        await this.loginButton.click();
    }

    async checkSuccesfullLogin (){
        await expect(this.shopingCartIcon).toBeVisible();
    }
}