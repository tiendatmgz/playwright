//@ts-check
import { test, expect } from '@playwright/test';
import { PokemonDashboardPage } from '../pages/day11.page';


// 🧪 BÀI 1 – FIX SEARCH FLAKY> 🎯 Yêu cầu> search "pi"> verify list đúng
// TC01 – Search debounce > GIVEN user nhập nhanh > WHEN debounce chạy > THEN UI chỉ apply keyword cuối
test('TC01 – Search debounce', async ({ page }) => {
    const resPromise = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    )
    const pokePage = new PokemonDashboardPage(page)
    await pokePage.goto()
    await resPromise
    await pokePage.items.first().waitFor({ state: 'attached' })
    await expect(pokePage.status).toHaveText(/Loaded/)
    await pokePage.searchText('pi')
    await expect(pokePage.status).toHaveText(/Loaded/)
    let safe = 0
    do {
        safe++
        if (safe > 100) throw new Error('Pagination loop detected')
        for (let i = 0; i < await pokePage.items.count(); i++) {
            const el = pokePage.items.nth(i)
            await el.waitFor({ state: 'attached' })
            await expect(el).toContainText(/pi/)
        }
        const visibleNextBtn = await pokePage.btnNext.isVisible() && await pokePage.btnNext.isEnabled();
        if (visibleNextBtn) {
            await pokePage.btnNext.click()
        } else {
            break
        }
    } while (true)
})
// 🧪 BÀI 2 – VERIFY LOADING > 🎯 Yêu cầu > reload > verify: > thấy Loading > rồi Loaded
// TC02 – Loading transition > GIVEN reload > WHEN loading > THEN status chuyển đúng
test('TC02 – Loading transition', async ({ page }) => {
    const resPromise = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    )
    const pokePage = new PokemonDashboardPage(page)
    await pokePage.goto()
    await resPromise
    await pokePage.items.first().waitFor({ state: 'attached' })
    await expect(pokePage.status).toHaveText(/Loaded/)
    await pokePage.btnReload.click()
    await expect(pokePage.status).toHaveText(/Loading/)
    await expect(pokePage.status).toHaveText(/Loaded/)
    expect(await pokePage.items.count()).toBeGreaterThan(0)
})
// 🧪 BÀI 3 – DEBOUNCE SEARCH (REAL WORLD) > 🎯 Yêu cầu > nhập nhanh: p → pi → pik >verify: >chỉ apply keyword cuối
// TC03 – Race condition > GIVEN click liên tục > WHEN nhiều request > THEN UI stable
test('TC03 – Race condition', async ({ page }) => {
    const resPromise = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    )
    const pokePage = new PokemonDashboardPage(page)
    await pokePage.goto()
    await resPromise
    await pokePage.items.first().waitFor({ state: 'attached' })
    await expect(pokePage.status).toHaveText(/Loaded/)
    await pokePage.searchText('p')
    await pokePage.searchText('pi')
    await pokePage.searchText('pik')
    await expect(pokePage.status).toHaveText(/Loaded/)
    let safe = 0
    do {
        safe++
        if (safe > 100) throw new Error('Pagination loop detected')
        for (let i = 0; i < await pokePage.items.count(); i++) {
            const el = pokePage.items.nth(i)
            await el.waitFor({ state: 'attached' })
            await expect(el).toContainText(/pik/)
        }
        const visibleNextBtn = await pokePage.btnNext.isVisible() && await pokePage.btnNext.isEnabled();
        if (visibleNextBtn) {
            await pokePage.btnNext.click()
        } else {
            break
        }
    } while (true)
})
// 🧪 BÀI 4 – PREVENT DOUBLE REQUEST > 🎯 Yêu cầu > spam click Reload > verify: > UI vẫn stable
// TC04 – Pagination stability > GIVEN next nhiều lần > WHEN render > THEN không crash
test('TC04 – Pagination stability', async ({ page }) => {
    const resPromise = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    )
    const pokePage = new PokemonDashboardPage(page)
    await pokePage.goto()
    await resPromise
    await pokePage.items.first().waitFor({ state: 'attached' })
    await expect(pokePage.status).toHaveText(/Loaded/)
    for (let i = 0; i < 5; i++) {
        await pokePage.btnReload.click()
    }
    await expect(pokePage.status).toHaveText(/Loading/)
    await expect(pokePage.status).toHaveText(/Loaded/)
    expect(await pokePage.items.count()).toBeGreaterThan(0)

})
// 🧪 BÀI 5 – PAGINATION FLAKY > 🎯 Yêu cầu > click next liên tục > verify: > không crash > data đúng
// TC05 – No hard wait > GIVEN test run > THEN không dùng timeout
test('TC05 – No hard wait', async ({ page }) => {
    const resPromise = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    )
    const pokePage = new PokemonDashboardPage(page)
    await pokePage.goto()
    await resPromise
    await pokePage.items.first().waitFor({ state: 'attached' })
    await expect(pokePage.status).toHaveText(/Loaded/)
    for (let i = 0; i < 5; i++) {
        await pokePage.btnNext.click()
    }
    await expect(pokePage.status).toHaveText(/Loaded/)
    await pokePage.items.first().waitFor({ state: 'attached' })
    expect(await pokePage.items.count()).toBeGreaterThan(0)
})