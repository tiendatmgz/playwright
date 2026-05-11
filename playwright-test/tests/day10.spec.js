//@ts-check
import { test, expect } from '@playwright/test';
import { UserApiPage } from '../pages/day9.page';
import { getUserApi, getTotalRows, nextIfCan, nextCount } from '../helper/day9.helper';
import { mockAPI } from '../test-data/day10.data';
test.describe('Day 10: API Mock', () => {

    test.describe('mock data 200', () => {
        test.beforeEach('Navigation', async ({ page }) => {
            await page.route('**/users*', async route => {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify(mockAPI)
                })
            })
            await page.goto('/index-day9.html');
        })
        test('mock data 200 have 3 row', async ({ page }) => {
            const userPage = new UserApiPage(page);
            await userPage.waitLoading();
            await userPage.waitLoaded();
            const total = await getTotalRows(page);
            expect(total).toEqual(3);
            await expect(userPage.allRow.first()).toContainText(`Alex`)
            await expect(userPage.nextBtn).toBeDisabled()
        })
    })
    test.describe('mock data empty', () => {
        test.beforeEach('Navigation', async ({ page }) => {
            await page.route('**/users*', async route => {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify([])
                })
            })
            await page.goto('/index-day9.html');
        })
        test('no Data', async ({ page }) => {
            const userPage = new UserApiPage(page);
            await userPage.waitLoading();
            await userPage.waitNoData();
            const total = await getTotalRows(page);
            expect(total).toEqual(0);
            // await userPage.waitError();
            // const total = await getTotalRows(page);
            // expect(total).toEqual(1);
            // await expect(userPage.allRow.first()).toContainText('FAILED TO LOAD')
            // await expect(userPage.nextBtn).toBeDisabled()
        })

    })
    test.describe('mock data 500', () => {
        test.beforeEach('Navigation', async ({ page }) => {
            await page.route('**/users*', async route => {
                await route.fulfill({
                    status: 500,
                    contentType: 'application/json',
                    body: JSON.stringify([])
                })
            })
            await page.goto('/index-day9.html');
        })
        test('mock data 500 error', async ({ page }) => {
            const userPage = new UserApiPage(page);
            await userPage.waitError();
            const total = await getTotalRows(page);
            expect(total).toEqual(1);
            await expect(userPage.allRow.first()).toContainText('FAILED TO LOAD')
            await expect(userPage.nextBtn).toBeDisabled()
        })
    })
    test.describe('mock data 200 with delay 3s', () => {
        test.beforeEach('Navigation', async ({ page }) => {
            await page.route('**/users*', async route => {
                await new Promise(resolve => setTimeout(resolve, 3000));
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify(mockAPI)
                })
            })
            await page.goto('/index-day9.html');
        })
        test('mock data 500 error', async ({ page }) => {
            const userPage = new UserApiPage(page);
            await userPage.waitLoading();
            await userPage.waitLoaded();
            const total = await getTotalRows(page);
            expect(total).toEqual(3);
            await expect(userPage.allRow.first()).toContainText(`Alex`)
            await expect(userPage.nextBtn).toBeDisabled()
        })
    })
})
