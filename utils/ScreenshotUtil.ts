import { Page } from '@playwright/test';

export class ScreenshotUtil {

  static async capture(page: Page, name: string) {

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

    await page.screenshot({
      path: `screenshots/${name}-${timestamp}.png`,
      fullPage: true
    });

  }

}