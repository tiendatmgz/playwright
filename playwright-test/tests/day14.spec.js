//@ts-check
import { test, expect } from '@playwright/test';
import { PokemonDashboardPage } from '../pages/day11.page';
import { searchData } from '../test-data/day14.data'
import { waitAPIandGoToPage } from '../helper/day14.helper'

test.describe('🧩 BÀI 1 – DATA DRIVEN SEARCH', () => {
    test.beforeEach('Wait API and go to page', async ({ page }) => {
        await waitAPIandGoToPage(page);
    })
    searchData.forEach(element => {
        test(`Fill and search ${element.keyWord}`, async ({ page }) => {
            const pokePage = new PokemonDashboardPage(page);
            await expect(pokePage.status).toHaveText(/Loaded/, { timeout: 10000 })
            await pokePage.items.first().waitFor({ state: 'attached' })
            await pokePage.inputSearch.fill(element.keyWord)
            if (element.expectedMin === 0) {
                await expect(pokePage.status).toHaveText(/No data/)
                expect(await pokePage.items.count()).toEqual(0)
            } else {
                await expect(pokePage.status).toHaveText(/Loaded/, { timeout: 10000 })
                await pokePage.items.first().waitFor({ state: 'attached' })
                expect(await pokePage.items.count()).toBeGreaterThan(0)
            }
        })
    });
})

test('🧩 BÀI 3 – ASSERT CARD DATA (REAL QA)', async ({ page }) => {
    await page.route(`**/pokemon?*`, async route => {
        await route.continue();
    })
    await page.route(`**/pokemon/1/`, async route => {
        const response = await route.fetch();
        const json = await response.json();
        json.name = 'datvt'
        json.types = [
            { type: 'fire' }
        ]
       
    })
    const pokePage = new PokemonDashboardPage(page);
    pokePage.goto()
    await expect(pokePage.status).toHaveText(/Loaded/, { timeout: 10000 })
    await pokePage.items.first().waitFor({ state: 'attached' })
    expect(await pokePage.items.count()).toBeGreaterThan(0)
    expect(pokePage.items.first()).toContainText(/9999/)
})


test.describe('🧩 BÀI 4 – STRESS SEARCH (FLAKY REAL WORLD)', () => {
    test.beforeEach('Wait API and go to page', async ({ page }) => {
        await waitAPIandGoToPage(page);
    })
    test('â', async ({ page }) => {
        const pokePage = new PokemonDashboardPage(page);
        await expect(pokePage.status).toHaveText(/Loaded/, { timeout: 10000 })
        await pokePage.items.first().waitFor({ state: 'attached' })
        const dataSearchFill = ['p', 'pi', 'pik', 'pika', 'pikachu']
        for (let i = 0; i < dataSearchFill.length; i++) {
            await pokePage.inputSearch.fill(dataSearchFill[i])
        }
        await expect(pokePage.status).toHaveText(/Loaded/, { timeout: 10000 })
        await pokePage.items.first().waitFor({ state: 'attached' })
        let safe = 0
        do {
            safe++
            if (safe > 100) throw new Error('Pagination loop detected')
            for (let i = 0; i < await pokePage.items.count(); i++) {
                const el = pokePage.items.nth(i)
                await el.waitFor({ state: 'attached' })
                await expect(el).toContainText(/pikachu/)
            }
            const visibleNextBtn = await pokePage.btnNext.isVisible() && await pokePage.btnNext.isEnabled();
            if (visibleNextBtn) {
                await pokePage.btnNext.click()
            } else {
                break
            }
        } while (true)
    })

})