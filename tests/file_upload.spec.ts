import { test, expect } from '@playwright/test';
import path from 'path';

test.only('file upload', async ({ page}) => {
  
    await page.goto("https://demoqa.com/upload-download");

    const filePath = path.join(process.cwd(), "resources", "images.png")

    await page.locator("#uploadFile").setInputFiles(filePath);

    await expect(page.locator("#uploadedFilePath")).toContainText("images.png");

    await page.pause();


});