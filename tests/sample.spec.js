import {test, expect} from '@playwright/test';
test ('day1', async({page})=> {
    await page.goto('https://www.amazon.in/')
})

test ('day2', async({page})=> {
    await page.goto('https://www.flipkart.in/')
})
test ('day3', async({page})=> {
    await page.goto('https://www.meesho.in/')
})
