//@ts-check
import { test, expect } from '@playwright/test';
import { UserApiPage } from '../pages/day9.page';
import { getUserApi, getTotalRows } from '../helper/day9.heper';
test.describe('DAY 9 – USER API',() => {
    test.beforeEach('Navigation', async ({ page }) => {
        await page.goto('/index-day9.html');
        // await page.goto('/web/index-day9.html');

    })
    test.describe('GET API FIRST', () => {

        let resStatusText
        let userData = []
        test.beforeAll('USER/API - DATA', async ({ request }) => {
            const req = await getUserApi(request);
            expect(req.status()).toBe(200);
            resStatusText = req.statusText();
            userData = await req.json();
        })

        // 🧩 BÀI 1 – LOAD DATA (API MOCK)
        test('USER/STATUS MESSAGE - LOADED', async ({ page }) => {
            const userApiPage = new UserApiPage(page);
            await expect(userApiPage.pendingStatus).toHaveText('Loaded')
        })

        test('USER/TABLE - ITEM COUNT', async ({ page }) => {
            await page.waitForSelector('tbody tr');
            const userApiPage = new UserApiPage(page);
            expect(userApiPage.itemCount).toHaveText(`${userData.length} items`)
        })
        test('USER/TABLE - TABLE RECORD COUNT', async ({ page }) => {
            await page.waitForSelector('tbody tr');
            const tableCount = await getTotalRows(page)
            expect(tableCount).toBe(userData.length)
        })
    })

    // // 🧩 BÀI 2 – FILTER STATUS
    test('FILTER – có kết quả', async ({ page }) => {
        const userPage = new UserApiPage(page);
        await userPage.waitLoaded();
        await userPage.fillSearch('cl');
        await userPage.waitLoading();
        await userPage.waitLoaded();
        const total = await getTotalRows(page);
        expect(total).toBeGreaterThan(0);
    });

    test('FILTER – không có kết quả', async ({ page }) => {
        const userPage = new UserApiPage(page);
        await userPage.waitLoaded();
        await userPage.fillSearch('zzzzzz');
        await userPage.waitLoading();
        await expect(userPage.pendingStatus).toHaveText('No data');
        const total = await getTotalRows(page);
        expect(total).toBe(0);

    });

    test('FILTER – reload show loading then loaded', async ({ page }) => {
        const userPage = new UserApiPage(page);
        await userPage.clickBtn('Reload');
        await userPage.waitLoading();
        await userPage.waitLoaded();
        await expect(userPage.allRow.first()).toBeVisible();
    });
});