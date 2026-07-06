import { chromium } from "playwright";
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 800 }, deviceScaleFactor: 2 });
const page = await context.newPage();
await page.goto("http://localhost:3030", { waitUntil: "networkidle", timeout: 30000 });
await page.waitForTimeout(2000);
await page.screenshot({ path: "screenshots/generated.png", fullPage: true });
console.log("Generated screenshot saved");
await browser.close();
