//@ts-check
import { test, expect } from '@playwright/test';
import { UserApiPage } from '../pages/day9.page';
import { getUserApi, getTotalRows, nextIfCan, nextCount } from '../helper/day9.helper';
test.describe('DAY 9 – USER API', () => {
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

    // bài 3
    test('NEXT PAGE render đúng data', async ({ page }) => {
        const userPage = new UserApiPage(page);
        await userPage.waitLoading();
        await userPage.waitLoaded();
        const firstRow = userPage.table.first().locator('tbody tr').first()
        const page1Text = await firstRow.textContent()
        // console.log(page1Text)
        await userPage.clickBtn('Next')
        // @ts-ignore
        await expect(firstRow).not.toHaveText(page1Text)
    });
    test('PREV disabled ở page đầu', async ({ page }) => {
        const userPage = new UserApiPage(page);
        await userPage.waitLoading();
        await userPage.waitLoaded();
        await expect(userPage.prevBtn).toBeDisabled()
    });

    test('NEXT disabled ở page cuối', async ({ page }) => {
        const userPage = new UserApiPage(page);
        await nextIfCan(page);
        await expect(userPage.getBtn('Next')).toBeDisabled()
    });
    test('Pagination reset khi filter', async ({ page }) => {
        const userPage = new UserApiPage(page);
        await nextCount(page, 1);
        await userPage.waitLoading();
        await userPage.waitLoaded();
        const firstRow = userPage.table.first().locator('tbody tr').first()
        const page1Text = await firstRow.textContent()
        userPage.fillSearch('ch')
        await userPage.waitLoading();
        await userPage.waitLoaded();
        // @ts-ignore
        await expect(firstRow).not.toHaveText(page1Text)
    });
    test('SORT – name asc', async ({ page }) => {
        const userPage = new UserApiPage(page);
        await userPage.waitLoading()
        await userPage.waitLoaded()
        await userPage.setSelectOption('sortName', 'name-asc');
        await userPage.waitLoading()
        await userPage.waitLoaded()
        const names = userPage.allRow.locator('td:nth-child(1)')
        console.log(names);
    })
});