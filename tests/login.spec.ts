import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import loginData from '../test-data/loginData.json';
import config from '../utils/envLoader';
/*
test.describe('Login Tests', () => {

  loginData.users.forEach((user) => {

    test(`Login test for user: ${user.username}`, async ({ page }) => {

      const loginPage = new LoginPage(page);

      await loginPage.navigateToLoginPage();

      await loginPage.login(user.username, user.password);

      const message = await loginPage.getLoginMessage();

      await expect(message).toContain(user.expectedMessage);

    });

  });

});*/

test('Verify login using environment config', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(config.username, config.password);

    const message = await loginPage.getLoginMessage();

    await expect(message).toContain("You logged into a secure area!");
    
    await test.info().attach("Login Screenshot", {
  body: await page.screenshot(),
  contentType: "image/png",
});

});

