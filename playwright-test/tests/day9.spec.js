//@ts-check
import { test, expect } from '@playwright/test';
import { RegisterAccount } from '../pages/day8.page';
import { userNameDatas, passwordTestsDatas, emailTestDatas, confirmPasswordTestDatas, ageTestDatas } from '../test-data/day8.data'

test.describe(() => {
    test.beforeEach('Navigation', async ({ page }) => {
        await page.goto('/index-day9.html');
    })

    test('res api - test', async ({ page }) => {
        const response = await page.request.get('https://jsonplaceholder.typicode.com/users')
        expect(response.status()).toBe(200);
        const data = await response.json();
        console.log(data);
    })
})