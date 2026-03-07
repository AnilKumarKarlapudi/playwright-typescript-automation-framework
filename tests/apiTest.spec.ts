import { test, expect } from '@playwright/test';
import { getUsers } from '../api/apiHelper';

test('@api Verify users API', async () => {

  const response = await getUsers();

  expect(response.status()).toBe(200);

  const body = await response.json();

  console.log(body);

  expect(body).toBeTruthy();

});