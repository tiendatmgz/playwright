//@ts-check
import { test, expect } from '@playwright/test';
test.describe('DAY 2',() => {
    test.beforeEach('Navigation', async ({ page }) => {
        await page.goto('/index.html');
    });

    //region 🧩 BÀI 1 – LOGIN BUTTON (ROLE)
    test('LOGIN BUTTON (ROLE)', async ({ page }) => {
        await page.getByRole('button', { name: 'Login' }).click();
    });

    //region 🧩 BÀI 2 – INPUT USERNAME (LABEL)
    test('INPUT USERNAME (LABEL)', async ({ page }) => {
        await page.getByLabel(/Username:/).fill('admmin');
        await page.getByLabel(/Password:/).fill('123456');
        await expect(page.getByLabel(/Username:/)).toHaveValue('admmin')
        await expect(page.getByLabel(/Password:/)).toHaveValue('123456')
    });

    //region 🧩 BÀI 3 – LOGIN MESSAGE (TEXT)
    test.describe(() => {
        test.beforeEach('LOGIN MESSAGE (TEXT)', async ({ page }) => {
            const success = page.getByText(/Login success/);
            const failed = page.getByText(/Login failed/);
            const loginBtn = page.getByRole('button', { name: 'Login' });
            const username = page.getByLabel(/Username:/);
            const password = page.getByLabel(/Password:/);
            await expect(page.getByText(/Login success/)).not.toBeVisible();
            await expect(page.getByText(/Login failed/)).not.toBeVisible();
        })

        test('LOGIN MESSAGE WITHOUT USERNAME AND PASSWORD', async ({ page }) => {
            await page.getByRole('button', { name: 'Login' }).click();
            await expect(page.getByText(/Login failed/)).toBeVisible();
        })

        test('LOGIN MESSAGE WITHOUT PASSWORD', async ({ page }) => {
            await page.getByLabel(/Username:/).fill('admmin');
            await page.getByRole('button', { name: 'Login' }).click();
            await expect(page.getByText(/Login failed/)).toBeVisible();
        })

        test('LOGIN MESSAGE WITHOUT USERNAME', async ({ page }) => {
            await page.getByLabel(/Password:/).fill('123456');
            await page.getByRole('button', { name: 'Login' }).click();
            await expect(page.getByText(/Login failed/)).toBeVisible();
        })

        test('LOGIN MESSAGE FAILED', async ({ page }) => {
            await page.getByLabel(/Username:/).fill('datvt');
            await page.getByLabel(/Password:/).fill('123456');
            await page.getByRole('button', { name: 'Login' }).click();
            await expect(page.getByText(/Login failed/)).toBeVisible();
        })

        test('LOGIN MESSAGE SUCCESS', async ({ page }) => {

            await page.getByLabel(/Username:/).fill('admin');
            await page.getByLabel(/Password:/).fill('123456');
            await page.getByRole('button', { name: 'Login' }).click();
            await expect(page.getByText(/Login success/)).toBeVisible();
        })
    })

    //region 🧩 BÀI 4 – COUNTER VALUE (KHÔNG CÓ ROLE)
    test('COUNTER VALUE (KHÔNG CÓ ROLE)', async ({ page }) => {
        const count = page.locator('#count');
        const increaseBtn = page.getByRole('button', { name: 'Increase' });
        const resetBtn = page.getByRole('button', { name: 'Reset' });
        let clickCount = 5;
        for (let i = 0; i < clickCount; i++) {
            await increaseBtn.click();
        };
        await expect(count).toHaveText(clickCount + '');

        await resetBtn.click();
        await expect(count).toHaveText('0');

        clickCount = 10;
        for (let i = 0; i < clickCount; i++) {
            await increaseBtn.click();
        };
        await expect(count).toHaveText(clickCount + '');
        await resetBtn.click();
        await expect(count).toHaveText('0');
    });

    //region 🧩 BÀI 5 – TOGGLE MESSAGE (VISIBLE / HIDDEN)
    test('TOGGLE MESSAGE (VISIBLE / HIDDEN)', async ({ page }) => {
        const showMessageBtn = page.getByRole('button', { name: 'Show Message' });
        const showMessageText = page.getByText(/Hello Playwright 👋/);
        await expect(showMessageText).toBeHidden();
        await showMessageBtn.click();
        await expect(showMessageText).not.toBeHidden();
        await showMessageBtn.click();
        await expect(showMessageText).toBeHidden();
        await showMessageBtn.click();
        await expect(showMessageText).not.toBeHidden();
    });
});


