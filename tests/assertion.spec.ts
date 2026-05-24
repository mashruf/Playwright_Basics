import { test, expect } from '@playwright/test';

test('Assertion', async ({ page }) => {
  
    await page.goto("automation-practice-form");

    const regLocator = page.getByRole("heading", { name: "Practice Form" });

    await expect(regLocator).toHaveText("Practice Form");

    await expect(regLocator).toContainText("Practice");

    const regLocText = await regLocator.textContent();

    expect(regLocText).toBe("Practice Form");

    expect(regLocText).toContain("Form");

    await page.pause();

});