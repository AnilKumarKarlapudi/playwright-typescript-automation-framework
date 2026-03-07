import { request } from '@playwright/test';

export async function getApiContext() {

  return await request.newContext({
    baseURL: 'https://jsonplaceholder.typicode.com',
    timeout: 60000,
    ignoreHTTPSErrors: true,
    extraHTTPHeaders: {
      'Accept': 'application/json',
      'User-Agent': 'Playwright-API-Test'
    }
  });

}