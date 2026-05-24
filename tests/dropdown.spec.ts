import { test, expect } from '@playwright/test';

test('Single dropdown', async ({ page }) => {
  
    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator('#country').selectOption({ label : "Germany"});
    await page.waitForTimeout(3000);
    
    await page.locator('#country').selectOption({ value : "japan"});
    await page.waitForTimeout(3000);


    await page.locator('#country').selectOption({ index : 5});
    await page.waitForTimeout(3000);

});