import { Page, Locator, expect,test } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly sucessMessage: Locator;
    readonly errorMessage:Locator;
    readonly logout:Locator;
    readonly logoutAct:Locator;
    readonly logoutMessage:Locator;
    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('userName');
        this.passwordInput = page.getByPlaceholder('password');
        this.loginButton = page.locator('button[type="submit"]');
        this.errorMessage=page.locator('.oxd-alert-content-text')
        this.sucessMessage = page.locator('.oxd-topbar-header-userarea');
        this.logout=page.locator('.oxd-userdropdown-tab');
        this.logout=page.getByRole('menuitem');
        this.logoutMessage=page.locator('.orangehrm-login-title')

        
    }
     async goto() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    async login(username: string, password: string) {
        console.log("user "+username)
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
async assertLoginPassed() {
        await expect(this.sucessMessage).toBeVisible();
    }
    async assertLoginFailed() {
        await expect(this.errorMessage).toBeVisible();
    }

 async logoutAction() {
        await this.logout.click();
        await this.logoutAct.click();
        await expect(this.logoutMessage).toBeVisible();
    }

}
