import { test, expect } from '@playwright/test';

test('Single element locating', async ({ page }) => {
  
    await page.goto("automation-practice-form");

    const firstName = await page.locator("#firstName");
    const lastName = await page.locator("input[placeholder='Last Name']");
    const email = await page.locator('//input[@placeholder="name@example.com"]');


    await firstName.fill("John");
    await lastName.fill("Doe");
    await email.fill("johndoe@testmail.com");

    await page.pause();
    
});

test('Multiple element locating', async ({ page }) => {
  
    await page.goto("automation-practice-form");

    const formControl = await page.locator(".form-control");

    console.log(await formControl.count());

    await formControl.first().fill("John");

    await formControl.nth(1).fill("Doe");

    await formControl.last().fill("England");

    await page.pause();
    
    
});