import {test as base,expect,Page} from '@playwright/test';

type LoginFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<LoginFixtures>({
  loggedInPage: async ({ page }, use) => {
    await page.goto('https://example.com/login');
    await page.getByLabel('Username').fill('admin');
    await page.getByLabel('Password').fill('password');
    await page.getByRole('button', { name: 'Login' }).click();

    await use(page);
    await page.context().clearCookies();
  }
});

export { expect };
