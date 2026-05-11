//@ts-check
import { test, expect} from '@playwright/test';
import { PokemonDashboardPage } from '../../pages/day11.page';

// TC01 – Mock list success
// GIVEN mock API trả 3 items
// WHEN load page
// THEN UI hiển thị 3 card
test('TC01 – Mock list success', async ({ page }) => {
    await page.route('**/pokemon?*', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                results: [
                    { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
                    { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
                    { name: "venusaur", url: "https://pokeapi.co/api/v2/pokemon/3/" },
                ]
            })
        });
    });
    const pokemonDP = new PokemonDashboardPage(page);
    await pokemonDP.goto();
    await expect(pokemonDP.status).toHaveText(/Loaded/, { timeout: 10000 })
    await expect(pokemonDP.items).toHaveCount(3);
})


//region TC02 – Mock detail data
// GIVEN mock detail API
// WHEN load page
// THEN UI hiển thị đúng name + HP
test('TC02 – Mock detail data', async ({ page }) => {
    await page.route('**/pokemon?*', async route => {
        route.continue()
    });
    await page.route('**/pokemon/1/', async route => {
        const response = await route.fetch()
        const json = await response.json()
        json.name = 'datvt'
        for (let i = 0; i < json.stats.length; i++) {
            if (json.stats[i].stat.name === 'hp') json.stats[i].base_stat = '9999'
        }
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(json)
        })

    })
    const pokemonDP = new PokemonDashboardPage(page);
    await pokemonDP.goto();

    await expect(pokemonDP.status).toHaveText(/Loaded/, { timeout: 10000 })
    await expect(pokemonDP.items.first().getByText('datvt')).toBeVisible();
    await expect(pokemonDP.items.first().getByText('9999')).toBeVisible();
})

// TC03 – Empty state
// GIVEN API trả empty
// WHEN load page
// THEN UI hiển thị "No data"

test('TC03 – Empty state', async ({ page }) => {
    await page.route('**/pokemon?*', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                results: []
            })
        });
    });
    const pokemonDP = new PokemonDashboardPage(page);
    await pokemonDP.goto();
    // await page.waitForTimeout(5000);
    await expect(pokemonDP.status).toHaveText(`No data`)
    await expect(pokemonDP.items).toHaveCount(0);
})

// TC04 – API error
// GIVEN API trả 500
// WHEN load page
// THEN UI hiển thị "Error"
test('TC04 – API error', async ({ page }) => {
    await page.route('**/pokemon?*', async route => {
        await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({
                message: 'Internal Server Error'
            })
        })
    });
    const pokemonDP = new PokemonDashboardPage(page);
    await pokemonDP.goto();
    await expect(pokemonDP.status).toHaveText(`Error`)
    await expect(pokemonDP.items).toHaveCount(0);
})

// TC05 – Loading state
// GIVEN API delay 3s
// WHEN load page
// THEN hiển thị "Loading..." trước
test('TC05 – Loading state', async ({ page }) => {
    await page.route('**/pokemon?*', async route => {
        await new Promise(resolve => setTimeout(resolve, 3000));
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                results: [
                    { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
                    { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
                    { name: "venusaur", url: "https://pokeapi.co/api/v2/pokemon/3/" },
                ]
            })
        })
    });
    const pokemonDP = new PokemonDashboardPage(page);
    await pokemonDP.goto();
    await expect(pokemonDP.status).toHaveText(/Loaded/, { timeout: 10000 })
    await expect(pokemonDP.items).toHaveCount(3);
})


// TC06 – Modify response
// GIVEN intercept modify name
// WHEN load page
// THEN UI hiển thị name đã sửa

test('TC06 – Modify response', async ({ page }) => {
    await page.route('**/pokemon?*', async route => {
        await route.continue()
    });
    await page.route('**/pokemon/1/', async route => {
        const response = await route.fetch()
        const json = await response.json()
        json.name = 'datvt'
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(json)
        })

    })
    const pokemonDP = new PokemonDashboardPage(page);
    await pokemonDP.goto();
    await expect(pokemonDP.status).toHaveText(/Loaded/, { timeout: 10000 })
    await expect(pokemonDP.items.first().getByText('datvt')).toBeVisible();
})

