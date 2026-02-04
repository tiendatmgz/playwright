//@ts-check
import { test, expect } from '@playwright/test';
import { loginDatas } from '../test-data/day4.data';
import { LoginPage } from '../pages/day4.page';
const timeout = { timeout: 5000 }

test.describe(() => {
    test.beforeEach('Navigation', async ({ page }) => {
        await page.goto('/index-level2.html');
    });
    for (const data of loginDatas) {
        //region 🧩 Bài 1 – Login flow
        //region 🧩 Bài 2 – Modal
        //region 🧩 Bài 3 – Table
        test(data.testName, async ({ page }) => {
            const loginPage = new LoginPage(page);

            // data flow
            await loginPage.loginAndSubmit(data);
            await loginPage.waitForLoginFinished();
            await loginPage.expectMessage(data.expectedVisibleText);
            // success
            if (data.isSuccess === true) {

                // modal
                await expect(loginPage.successModal).toBeVisible(timeout);
                await loginPage.closeSuccessModal();

                // table
                await expect(loginPage.successTable).toBeVisible(timeout);
                await expect(loginPage.successTable.getByRole('row', { name: 'admin' })).toBeVisible(timeout);
            };
        });
    };
});