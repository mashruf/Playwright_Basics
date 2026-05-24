import { test, expect } from '@playwright/test';

test('new tab', async ({ page, context }) => {
  
    await page.goto("https://demoqa.com/browser-windows");

    const pagePromise = context.waitForEvent("page");

    await page.locator("#tabButton").click();

    let newPage = await pagePromise;

    console.log(await newPage.locator("h1").textContent());

    await newPage.close();

    await page.pause();
    
  
});
test('new window', async ({ page}) => {
  
    await page.goto("https://demoqa.com/browser-windows");

    const popupPromise = page.waitForEvent("popup"); // using page fixture
                                                     // new window is a popup                           

    await page.locator("#windowButton").click();

    let newPopup = await popupPromise;

    console.log(await newPopup.locator("h1").textContent());

    await newPopup.close();

    await page.pause();
    
  
});