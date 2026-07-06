import { chromium } from "playwright";

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await page.goto("http://localhost:3020", { waitUntil: "networkidle" });
  await page.screenshot({ path: "screenshots/generated.png", fullPage: true });
  await browser.close();
  console.log("Screenshot saved");
})();
