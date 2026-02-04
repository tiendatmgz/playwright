//@ts-check
import { test, expect } from '@playwright/test';
import { RegisterAccount } from '../pages/day8.page';
import { userNameDatas, passwordTestsDatas, emailTestDatas, confirmPasswordTestDatas, ageTestDatas } from '../test-data/day8.data'

test.describe(() => {
    test.beforeEach('Navigation', async ({ page }) => {
        await page.goto('/index-day8.html');
    })

    test('Register Account - Click Register Button And No Fill Anything', async ({ page }) => {
        const registerAccount = new RegisterAccount(page)
        await registerAccount.registerBtn.click({ timeout: 5000 });
        await registerAccount.expect_field_error('username', false);
        await registerAccount.expect_field_error('email', false);
        await registerAccount.expect_field_error('password', false);
        await registerAccount.expect_field_error('age', false);
        await registerAccount.expect_field_error('gender', false);
        await registerAccount.expect_field_error('iAgreeWithTerms', false);
        await registerAccount.expect_visible_register_success_text(false);
    })

    // 🧪 Bài 2 – Validation từng field
    // test Username
    for (let name of userNameDatas) {
        test(`Register Account - Username = "${name}"`, async ({ page }) => {
            const registerAccount = new RegisterAccount(page)
            await registerAccount.username_fill_and_valid(name)
        })
    }

    // test Email 
    for (let email of emailTestDatas) {
        test(`Register Account - Email = "${email}"`, async ({ page }) => {
            const registerAccount = new RegisterAccount(page)
            await registerAccount.email_fill_and_valid(email)
        })
    }

    // test Password 
    for (let password of passwordTestsDatas) {
        test(`Register Account - Password = "${password}"`, async ({ page }) => {
            const registerAccount = new RegisterAccount(page)
            await registerAccount.password_fill_and_valid(password)
        })
    }
    // test Confirm Password 
    for (let confirmPassword of confirmPasswordTestDatas) {
        test(`Register Account - Confirm password = "${confirmPassword.confirmPassword}" & password = "${confirmPassword.password}"`, async ({ page }) => {
            const registerAccount = new RegisterAccount(page);
            await registerAccount.confirm_password_fill_and_valid(confirmPassword);
        })
    }

    // test Age
    for (let i = ageTestDatas.min; i < ageTestDatas.max; i++) {
        test(`Register Account - Age = ${i}`, async ({ page }) => {
            const registerAccount = new RegisterAccount(page)
            await registerAccount.age_fill_and_valid(i)
        })
    }
})
