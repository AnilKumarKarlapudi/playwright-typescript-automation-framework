import { Page, Locator } from '@playwright/test';
import { Logger } from '../utils/Logger';

export class BasePage {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate(url: string) {
        Logger.info(`Routing the page navigation`);
        await this.page.goto(url);
    }

    async click(locator: Locator) {
        Logger.info(`Clicking element: ${locator}`);
        await locator.click();
    }

    async fill(locator: Locator, value: string) {
        Logger.info(`Entering text into element`);
        await locator.fill(value);
    }

    async getText(locator: Locator) {
        Logger.info(`Fetching text from element`);
        return await locator.textContent();
    }

    async waitForVisible(locator: Locator) {
        await locator.waitFor({ state: 'visible',timeout:60000 });
    }

    async isVisible(locator: Locator) {
        return await locator.isVisible();
    }

}