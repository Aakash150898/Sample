import {test, expect} from '@playwright/test';
test ('day1', async({page})=> {
    await page.goto('https://www.amazon.in/')
})