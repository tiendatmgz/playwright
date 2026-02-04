//@ts-check
import { test } from '@playwright/test';
import { loginDatas } from '../test-data/day4.data';
import { LoginPage } from '../pages/day4.page';
test.describe(() => {
    test.beforeEach('Navigation', async ({ page }) => {
        await page.goto('/index.html');
    })
    for (const data of loginDatas) {
        test(data.testName, async ({ page }) => {
            const loginPage = new LoginPage(page);
            await loginPage.loginAndSubmit(data);
            await loginPage.expectMessage(data.expectedVisibleText)
        })
    }
});