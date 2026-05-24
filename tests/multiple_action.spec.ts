import { test, expect } from '@playwright/test';

test('button clicking', async ({ page }) => {
  
    await page.goto("https://demoqa.com/buttons");

    await page.locator("#doubleClickBtn").dblclick();

    await page.locator("#rightClickBtn").click({button: "right"});
    
    await expect(page.locator("#doubleClickMessage"))
    .toContainText("You have done a double click");

    await page.pause();

    

});