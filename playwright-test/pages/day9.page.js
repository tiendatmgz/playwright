import { expect } from '@playwright/test';

//@ts-check
export class UserApiPage {
    /**
     * @param {import('@playwright/test').Page} page 
     */
    constructor(page) {
        this.page = page

        // text box
        this.search = page.getByRole('textbox', { name: 'Search name / email…' });

        // select
        this.companyName = page.locator('#company');
        this.sortName = page.locator('#sort');

        // button
        this.reloadBtn = page.getByRole('button', { name: 'Reload' });
        this.prevBtn = page.getByRole('button', { name: 'Prev' });
        this.nextBtn = page.getByRole('button', { name: 'Next' });

        // table
        this.table = page.getByRole('table')
        this.allRow = this.table.locator('tbody tr');

        //message
        this.pendingStatus = page.locator('#status')
        this.itemCount = page.locator('#count')
    }

    /**
     * @param {'Reload'|'Prev'|'Next'} btn 
     * name of button to click
     */
    async clickBtn(btn) {
        await this.getBtn(btn).click();
    }

    /**
     * 
     * @param {string} value 
     */
    async fillSearch(value) {
        if (value !== undefined) await this.search.fill(value)
        await this.search.blur();
    }

    async waitLoading() {
        await this.pendingStatus.waitFor({ state: 'visible' });
        await this.pendingStatus.waitFor({ state: 'attached' });
        await expect(this.pendingStatus).toHaveText(/Loading/)
    }

    async waitLoaded() {
        await this.pendingStatus.waitFor({ state: 'visible' });
        await this.pendingStatus.waitFor({ state: 'attached' });
        await expect(this.pendingStatus).toHaveText(/Loaded/)
    }
    async waitNoData() {
        await this.pendingStatus.waitFor({ state: 'visible' });
        await this.pendingStatus.waitFor({ state: 'attached' });
        await expect(this.pendingStatus).toHaveText(/No data/)
    }
    async waitError() {
        await this.pendingStatus.waitFor({ state: 'visible' });
        await this.pendingStatus.waitFor({ state: 'attached' });
        await expect(this.pendingStatus).toHaveText(/Error/)
    }
    async goNextIfCan() {
        if (await this.getBtn('Next').isDisabled()) return false;
        await this.getBtn('Next').click();
        return true;
    }


    /**
     * @param {'sortName'|'companyName'} selectName  
     * @param {string} option 
     */
    async setSelectOption(selectName, option) {
        if (option !== undefined) await this.getSelect(selectName).selectOption(option);
    }

    /**
     * @param {'Reload'|'Prev'|'Next'} btn 
     * name of button locator
     */
    getBtn(btn) {
        switch (btn) {
            case 'Reload':
                return this.reloadBtn
            case "Prev":
                return this.prevBtn
            case "Next":
                return this.nextBtn
            default:
                throw new Error(`[Unknown button]: ${btn}`);
        }
    }

    /**
     * @param {'sortName'|'companyName'} name 
     */
    getSelect(name) {
        switch (name) {
            case 'sortName':
                return this.sortName
            case 'companyName':
                return this.companyName
            default:
                throw new Error(`[Unknown select]: ${name}`);
        }
    }

}