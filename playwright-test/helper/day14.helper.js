import { test } from '@playwright/test';
import { PokemonDashboardPage } from '../pages/day11.page';
//@ts-check
/**
 * @param {import('@playwright/test').Page} page  
 */
async function waitAPIandGoToPage(page) {
    const resPromise = page.waitForResponse(response =>
        response.url().includes('/pokemon?') && response.status() === 200
    );
    var pokePage = new PokemonDashboardPage(page);
    await pokePage.goto();
    await resPromise;
}

export { waitAPIandGoToPage }