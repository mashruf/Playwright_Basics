import { test, expect } from '@playwright/test';


test('simple alert', async ({ page }) => {
  
    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog',async (dialog)=>{
        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();

    })

    await page.locator('#alertBtn').click();

    await page.pause();
    

});
test('confirm alert', async ({ page }) => {
  
    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog',async (dialog)=>{
        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        // await dialog.accept();
        await dialog.dismiss();

    })

    await page.locator('#confirmBtn').click();

    await page.pause();
    

});


test('prompt alert', async ({ page }) => {
  
    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog',async (dialog)=>{
        expect(dialog.type()).toContain('prompt'); // prompt alert
        expect(dialog.message()).toContain('Please enter your name:');
        await dialog.accept("Rohon"); // to give the text on the prompt
        // await dialog.dismiss();

    })

    await page.locator('#promptBtn').click();

    await page.pause();
    

});