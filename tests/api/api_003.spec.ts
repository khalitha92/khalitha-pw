import { test, expect } from '@playwright/test';

test('API Key Authentication', async ({ request }) => {

    const response = await request.get(
        'https://www.qabash.com/api/tools/sample-api/auth/api-key',
        {
            headers: {
                'x-api-key': 'demo-key-abc123'
            }
        }
    );

    expect(response.status()).toBe(200);

    console.log(await response.json());
});