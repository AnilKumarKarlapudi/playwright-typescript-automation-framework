//import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import loginData from '../test-data/loginData.json';
import config from '../utils/envLoader';
import env from '../utils/envLoader';
import { test, expect } from '../fixtures/testFixture';
import * as allure from 'allure-js-commons';
/*  // This is intial code for username and password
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


test('@Smoke @ui Valid login test', async ({ loginPage, page }) => {

  await loginPage.navigateToLoginPage();

  await allure.owner('Anil Kumar');
  await allure.severity('critical');
  await allure.feature('Login Module');

  await loginPage.login(env.username, env.password);

  const message = await loginPage.getLoginMessage();

  await expect(message).toContain("You logged into a secure area!");

  const screenshot = await page.screenshot();

  // Playwright report attachment
  await test.info().attach("Login Screenshot", {
    body: screenshot,
    contentType: "image/png",
  });

  // Allure report attachment
  await allure.attachment(
    "Login Success Screenshot",
    screenshot,
    "image/png"
  );

});