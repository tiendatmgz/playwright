//@ts-check
import { API_URL } from '../config/day9.config';
import { UserApiPage } from '../pages/day9.page';

/**
 * @param {import('@playwright/test').Page} page  
 * @returns {Promise<number>}
 */
async function getTotalRows(page) {
    const userApiPage = new UserApiPage(page)
    let total = 0
    let safety = 0

    while (true) {

        const count = await userApiPage.allRow.count();
        total += count;

        const canNext = await userApiPage.goNextIfCan();
        if (!canNext) break;

        safety++
        if (safety > 20) {
            throw new Error('Pagination loop detected')
        }
    }
    return total
}

/**
 * @param {*} request 
 */
async function getUserApi(request) {
    return await request.get(`${API_URL}/users`);
}

/**
 * @param {import('@playwright/test').Page} page  
 */
async function nextIfCan(page) {
    const userApiPage = new UserApiPage(page)
    while (await userApiPage.nextBtn.isEnabled()) {
        await userApiPage.clickBtn('Next')
    }
}
/**
* @param {number} count 
* @param {import('@playwright/test').Page} page  
*/
async function nextCount(page, count) {
    const userApiPage = new UserApiPage(page)
    for (let i = 0; i < count; i++) {
        await userApiPage.clickBtn('Next')
    }
}
// function 
export { getTotalRows, getUserApi, nextIfCan, nextCount } 