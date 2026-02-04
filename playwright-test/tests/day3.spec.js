//@ts-check
import { test, expect, } from '@playwright/test';

const loginDatas = [
    { testName: 'LOGIN - WITHOUT USERNAME AND PASSWORD', username: undefined, password: '', expectedVisibleText: 'Login failed' },
    { testName: 'LOGIN - WITHOUT PASSWORD', username: 'datvt', password: '', expectedVisibleText: 'Login failed' },
    { testName: 'LOGIN - WITHOUT USERNAME', username: '', password: 'abc@123', expectedVisibleText: 'Login failed' },
    { testName: 'LOGIN - FAILED', username: 'datvt', password: 'abc@123', expectedVisibleText: 'Login failed' },
    { testName: 'LOGIN - SUCCESS', username: 'admin', password: '123456', expectedVisibleText: 'Login success' }
]
test.describe(() => {
    test.beforeEach('Navigation', async ({ page }) => {
        await page.goto('/index.html');
    });
    //region 🧪 BÀI TẬP 2 – REFATOR LOGIN TEST BẰNG HELPER
    //region 🧪 BÀI TẬP 3 – SUBMIT FORM RỖNG
    //region 🧪 BÀI TẬP 4 – RESET STATE(RẤT QUAN TRỌNG)
    loginDatas.forEach(({ testName, username, password, expectedVisibleText }) => {
        test(testName, async ({ page }) => {
            await login(page, username, password)
            await expect(page.getByText(expectedVisibleText)).toBeVisible();
        }
        );
    });
});

//region 🧪 BÀI TẬP 1 – TẠO HELPER LOGIN
/**
 * @param {any} page 
 * @param {any} password 
 * @param {any} username 
 */
async function login(page, username, password) {
    if (username != undefined)
        await page.getByLabel(/Username:/).fill(username);
    if (password != undefined)
        await page.getByLabel(/Password:/).fill(password);
    await page.getByRole('button', { name: "Login" }).click();
};
