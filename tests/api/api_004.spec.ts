import { test, expect } from '@playwright/test';

test('Bearer Token Authentication', async ({ request }) => {

    // Generate token
    const login = await request.post(
        'https://dummyjson.com/auth/login',
        {
            data: {
                username: 'emilys',
                password: 'emilyspass'
            }
        }
    );

    expect(login.status()).toBe(200);

    const body = await login.json();
    const token = body.accessToken;

    // Access protected API
    const response = await request.get(
        'https://dummyjson.com/auth/me',
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    expect(response.status()).toBe(200);

    console.log(await response.json());
});