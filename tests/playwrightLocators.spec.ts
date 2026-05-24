import { test, expect } from '@playwright/test';

test('Playwright element locating', async ({ page }) => {
  
    await page.goto("automation-practice-form");

    await page.getByRole("textbox", { name: "First Name"}).fill("John");
    await page.getByRole("textbox", { name: "Last Name"}).fill("Doe");

    // await page.getByLabel("Email").fill("johndoe@testmail.com");

    await page.getByPlaceholder("Mobile Number").fill("1234567890");

    await expect(page.getByText("Student Registration Form")).toBeVisible();

    // await expect(page.getByAltText("")).toBeEnabled()
    
    // await expect(page.getByTitle("")).toBeEnabled()
    
    // await expect(page.getByTestId("")).toBeEnabled()


    
});