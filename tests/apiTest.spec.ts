import { test, expect } from '../fixtures/testFixture';
//'@playwright/test';
import { getUsers } from '../api/apiHelper';
import * as allure from 'allure-js-commons';



// test('@api Verify users API', async () => {

//   const response = await getUsers();

//   expect(response.status()).toBe(200);

//   const body = await response.json();

//   console.log(body);

//   expect(body).toBeTruthy();

// });

// test('@api Verify users API', async ({ request }) => {

//   const response = await request.get('https://httpbin.org/get');

//   const responseBody = await response.json();

//   await allure.attachment(
//     'API Response',
//     JSON.stringify(responseBody, null, 2),
//     'application/json'
//   );

//   expect(response.status()).toBe(200);

// });



test('@api Verify users API', async () => {

  const response = await getUsers();

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  console.log(responseBody);

  await allure.attachment(
    'API Response',
    JSON.stringify(responseBody, null, 2),
    'application/json'
  );

  expect(responseBody).toBeTruthy();

});