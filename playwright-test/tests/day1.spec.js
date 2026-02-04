//@ts-check
import { test, expect } from '@playwright/test';
test.describe(() => {
  test.beforeEach('Navigation', async ({ page }) => {
    await page.goto('/index.html');
  })

  //region 1 – MỞ TRANG & CHECK TITLE
  test('CHECK TITLE', async ({ page }) => {
    await expect(page).toHaveTitle(/Playwright Mini Lab/);
  });

  //region 2 – TEST LOGIN FAIL
  test('LOGIN FAIL', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username:' }).fill('datvt');
    await page.getByRole('textbox', { name: 'Password:' }).fill('Abc@123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Login failed')).toBeVisible();
  })


  //region 3 – TEST LOGIN SUCCESS
  test('LOGIN SUCCESS', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username:' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password:' }).fill('123456');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Login success')).toBeVisible();
  })


  //region 4 – TEST COUNTER
  test('TEST COUNTER', async ({ page }) => {
    let counter = page.locator('#count');
    let increase = page.getByRole('button', { name: 'Increase' });
    let reset = page.getByRole('button', { name: 'Reset' });
    await expect(counter).toHaveText('0');
    for (let i = 0; i < 5; i++) {
      await increase.click();
    };
    await expect(counter).toHaveText('5');
    await reset.click();
    await expect(counter).toHaveText('0');
  })

  //region 5 – TOGGLE MESSAGE
  test('TOGGLE MESSAGE', async ({ page }) => {
    let text = page.getByText('Hello Playwright 👋');
    let showMessageBtn = page.getByRole('button', { name: 'Show Message' });
    await expect(text).not.toBeVisible();
    await showMessageBtn.click();
    await expect(text).toBeVisible();
    await showMessageBtn.click();
    await expect(text).not.toBeVisible();
  })
})