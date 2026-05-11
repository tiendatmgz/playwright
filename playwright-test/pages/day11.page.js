import { expect } from '@playwright/test';

//@ts-check
export class PokemonDashboardPage {

    /**
    * @param {import('@playwright/test').Page} page 
    */
    constructor(page) {
        this.page = page
        this.inputSearch = page.getByRole('textbox', { name: 'Search pokemon...' })
        this.inputType = page.locator('#type')

        this.btnReload = page.getByRole('button', { name: 'Reload' })
        this.btnNext = page.getByRole('button', { name: 'Next' })
        this.btnPrev = page.getByRole('button', { name: 'Prev' })

        this.status = page.locator('#status')
        this.list = page.locator('#list')
        this.items = this.list.locator('.poke')
    }

    /**
    * @param {import('@playwright/test').Page} page 
    */
    async goto() {
        // console.log('this.page.url:' + this.page.url())
        await this.page.goto('/index-day11.html')
    };

    /**
    * @param {'Reload'|'Next'|'Prev'} btn
    */
    async clickBtn(btn) {
        switch (btn) {
            case 'Reload':
                await this.btnReload.click()
                break;
            case 'Next':
                await this.btnNext.click()
                break;
            case 'Prev':
                await this.btnPrev.click()
                break;
            default:
                throw new Error(`Unknown button: ${btn}`);
        }
    }

    /**
    * @param {string} text 
    */
    async searchText(text) {
        await this.inputSearch.fill(text)
        await this.inputSearch.blur()
    }

    /**
     * @param {'grass'|'fire'|'water'} type 
     */
    async selectType(type) {
        await this.inputType.selectOption(type)
        await this.inputType.blur()
    }
}