//@ts-check
import { expect } from '@playwright/test';
export class LoginPage {
    /**
     * @param {*} page 
     */
    constructor(page) {
        this.page = page;
        this.password = page.getByLabel(/Password:/);
        this.username = page.getByLabel(/Username:/);
        this.loginButton = page.getByRole('button', { name: "Login" });
        this.loader = page.getByText('⏳ Processing...');
        this.successModal = page.locator('#successModal');
        this.successModalBtnClose = this.successModal.getByRole('button', { name: 'Close' });
        this.successTable = page.locator('#userTable');
    }

    /**
     * @param {Object} param0 
     * @param {*} param0.username 
     * @param {*} param0.password 
     */
    async login({ username, password }) {
        if (username !== undefined)
            await this.username.fill(username);
        if (password !== undefined)
            await this.password.fill(password);
    }

    /**
    * @param {Object} param0 
    * @param {*} param0.username 
    * @param {*} param0.password 
    */
    async loginAndSubmit({ username, password }) {
        await this.login({ username, password });
        await this.clickSubmit();
    }

    async waitForLoginFinished() {
        // Chờ loader biến mất là đủ
        await this.loader.waitFor({ state: 'hidden' });
    }

    async clickSubmit() {
        await this.loginButton.click();
    }



    async closeSuccessModal() {
        await this.successModalBtnClose.click();
        await expect(this.successModal).toBeHidden();
    }

    /**
     * @param {string} text 
     */
    async expectMessage(text) {
        await expect(this.page.getByText(text, { exact: true })).toBeVisible();
    }
}