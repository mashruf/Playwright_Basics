import { test, expect } from '@playwright/test';


test('Table data locating', async ({ page }) => {
  
    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.evaluate(()=>{
        window.scrollBy( 0, 700 );
    })


    await page.locator("tbody tr").first().waitFor({ timeout:50000 });

    const firstRow = page.locator("tbody tr").first();
    const firstCell = firstRow.locator("th").first();

    console.log(await firstCell.textContent());
    

});