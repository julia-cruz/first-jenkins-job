//const { test } = require('@playwright/test');

import { test } from '@playwright/test'; //new way of importing

test("Simple test", async ({ page }) => {
    //test code

    await page.goto("https://example.com");
    await page.waitForTimeout(3000);
});
