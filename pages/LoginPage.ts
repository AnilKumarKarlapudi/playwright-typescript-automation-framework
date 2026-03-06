import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import config from '../utils/envLoader';
import { Logger } from '../utils/Logger';

export class LoginPage extends BasePage {

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly flashMessage: Locator;

    constructor(page: Page) {
        super(page);

        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('button[type="submit"]');
        this.flashMessage = page.locator('#flash');
    }

    async navigateToLoginPage() {
        //await this.navigate('https://the-internet.herokuapp.com/login');
        Logger.info("Navigating to Login Page");
        await this.navigate(`${config.baseUrl}/login`);
    }

    async enterUsername(username: string) {
        await this.page.waitForTimeout(5000);
        await this.fill(this.usernameInput, username);
    }

    async enterPassword(password: string) {
        await this.page.waitForTimeout(5000);
        await this.fill(this.passwordInput, password);
    }

    async clickLogin() {
        await this.page.waitForTimeout(1000);
        await this.click(this.loginButton);
    }

    async login(username: string, password: string) {

        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();

    }

    async getLoginMessage() {

        await this.waitForVisible(this.flashMessage);
        return await this.getText(this.flashMessage);

    }

}