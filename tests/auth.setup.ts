import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage'; // Importing your new class
import * as rawTestData from './test-data.json';

test('authenticate', async ({ page }) => {
  // 1. Create an instance of the LoginPage
  const loginPage = new LoginPage(page);

  // 2. Use the methods we defined
  await loginPage.goto();
  await loginPage.login(rawTestData.validUser.username, rawTestData.validUser.password);

  // 3. Verify the result (Assertion stays in the test!)
  await expect(page).toHaveURL(/inventory.html/);
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});