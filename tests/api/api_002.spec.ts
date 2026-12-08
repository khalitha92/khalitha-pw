import { test, expect } from '@playwright/test';


const endpoint = 'https://httpbin.org/basic-auth/student/Password123';


test('Basic Auth - valid credentials', async ({ request }) => {
  const credentials = Buffer
    .from('student:Password123', 'utf8')
    .toString('base64');


  const response = await request.get(endpoint, {
    headers: {
      Authorization: `Basic ${credentials}`,
    },
    maxRedirects: 0,
  });


  expect(response.status()).toBe(200);


  const body = await response.json();


  expect(body).toMatchObject({
    authenticated: true,
    user: 'student',
  });
});


test('Basic Auth - incorrect password', async ({ request }) => {
  const credentials = Buffer
    .from('student:WrongPassword', 'utf8')
    .toString('base64');


  const response = await request.get(endpoint, {
    headers: {
      Authorization: `Basic ${credentials}`,
    },
    maxRedirects: 0,
  });


  expect(response.status()).toBe(401);
});


test('Basic Auth - missing credentials', async ({ request }) => {
  const response = await request.get(endpoint, {
    maxRedirects: 0,
  });


  expect(response.status()).toBe(401);
});
