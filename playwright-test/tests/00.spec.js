//@ts-check
import { test, expect } from '@playwright/test';
test('ok', async ({ page }) => {
    await page.goto('http://127.0.0.1:5501/playwright/html/index.html');
})