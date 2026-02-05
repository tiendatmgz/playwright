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

export { getTotalRows, getUserApi } 