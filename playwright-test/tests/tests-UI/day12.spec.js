
//@ts-check
import { test, expect } from '@playwright/test';
import { PokemonDashboardPage } from '../../pages/day11.page';

// 🧪 BÀI 1 – VERIFY LOAD DATA (API vs UI) -> 🎯 Yêu cầu -> load page -> bắt API /pokemon -> lấy list name -> so với UI
// TC01 – Load data sync -> GIVEN load page -> WHEN API trả data -> THEN UI hiển thị đúng name
test('TC01 – Load data sync', async ({ page }) => {
    // Start
    const response1Promise = page.waitForResponse(response =>
        response.url().includes('/pokemon') && response.status() === 200
    )
    const pokePageObj = new PokemonDashboardPage(page);
    await pokePageObj.goto();
    const response1 = await response1Promise;
    const data1 = await response1.json();
    const firstName = data1.results[0].name;
    const firstItem = page.locator('.poke').first();
    await firstItem.waitFor({ state: 'attached' });
    await expect(firstItem).toBeVisible();
    await expect(firstItem).toContainText(firstName);
});

// 🧪 BÀI 2 – SEARCH (API + UI) => 🎯 Yêu cầu => nhập: pi => verify: => UI chỉ show pokemon chứa "pi"
// TC02 – Search sync -> GIVEN nhập keyword -> WHEN filter apply -> THEN UI match keyword
test('TC02 – Search sync', async ({ page }) => {
    // Start
    const responePromise1 = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    );
    const pokePageObj = new PokemonDashboardPage(page);
    await pokePageObj.goto();
    await responePromise1;
    const firstItem = page.locator('.poke').first();
    await firstItem.waitFor({ state: 'attached' });
    await pokePageObj.searchText('pi');
    const items = pokePageObj.items;
    for (let i = 0; i < await items.count(); i++) {
        const el = items.nth(i);
        await expect(el).toBeVisible();
        const text = await el.textContent();
        expect(text).not.toBeNull();
        expect(text).toContain('pi');
    };
});

// 🧪 BÀI 3 – FILTER TYPE -> 🎯 Yêu cầu -> chọn type = "grass" -> verify: -> tất cả item có type grass
// TC03 – Filter type sync -> GIVEN chọn type -> WHEN filter apply -> THEN UI đúng type
test('TC03 – Filter type sync', async ({ page }) => {
    // Start
    const resPromise = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    );
    const pokePageObj = new PokemonDashboardPage(page);
    await pokePageObj.goto();
    await resPromise;
    await pokePageObj.items.first().waitFor({ state: 'attached' });
    await pokePageObj.selectType('grass');
    do {
        const items = pokePageObj.items;
        for (let i = 0; i < await items.count(); i++) {
            const el = items.nth(i);
            await expect(el).toBeVisible();
            const text = await el.textContent();
            expect(text).not.toBeNull();
            expect(text).toContain('grass');
        };
        const isNextVisible = await pokePageObj.btnNext.isVisible() && await pokePageObj.btnNext.isEnabled()
        if (isNextVisible) {
            await pokePageObj.btnNext.click()
        } else {
            break
        }
    } while (true)
});

// 🧪 BÀI 4 – SEARCH + FILTER(REAL CASE) -> 🎯 Yêu cầu -> search: a -> filter: fire -> verify: -> UI đúng theo cả 2 điều kiện
// TC04 – Search + filter -> GIVEN nhập + chọn-> WHEN apply-> THEN UI đúng cả 2
test('TC04 – Search + filter', async ({ page }) => {
    // Start
    const resPromise = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    )
    const pokePageObj = new PokemonDashboardPage(page);
    await pokePageObj.goto();
    await resPromise;
    await pokePageObj.items.first().waitFor({ state: 'attached' })
    await pokePageObj.searchText('a')
    await pokePageObj.selectType('fire')
    const items = pokePageObj.items;
    for (let i = 0; i < await items.count(); i++) {
        const el = items.nth(i)
        await expect(el).toBeVisible();
        const text = await el.textContent();
        expect(text).not.toBeNull();
        expect(text).toContain('a');
        expect(text).toContain('fire');
    }

});

// 🧪 BÀI 5 – PAGINATION + DATA -> 🎯 Yêu cầu -> click next -> verify: -> data khác page trước
// TC05 – Pagination -> GIVEN page 1 -> WHEN next -> THEN data khác
test('TC05 – Pagination', async ({ page }) => {
    // Start
    const resPromise = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    )
    const pokePageObj = new PokemonDashboardPage(page);
    await pokePageObj.goto();
    await resPromise;
    await pokePageObj.items.first().waitFor({ state: 'attached' })
    const itemPage1 = await pokePageObj.items.allTextContents()
    console.log(itemPage1)
    await pokePageObj.clickBtn('Next')
    const itemPage2 = await pokePageObj.items.allTextContents()
    expect(itemPage2).not.toEqual(itemPage1)
});

// 🧪 BÀI 6 – EMPTY STATE -> 🎯 Yêu cầu -> search: zzzz -> verify: -> status = "No data"
// TC06 – Empty state -> GIVEN keyword không match -> THEN show "No data"
test('TC06 – Empty state', async ({ page }) => {
    // Start
    const resPromise = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    )
    const pokePageObj = new PokemonDashboardPage(page);
    await pokePageObj.goto();
    await resPromise;
    await pokePageObj.searchText('zzz');
    await expect(pokePageObj.status).toHaveText(/No data/)
    await expect(pokePageObj.items).toHaveCount(0)
});