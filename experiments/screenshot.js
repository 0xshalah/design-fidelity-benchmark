const { chromium } = require("playwright");

const experiments = [
  { name: "github", url: "http://localhost:3040", port: 3040 },
  { name: "airbnb", url: "http://localhost:3041", port: 3041 },
];

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  for (const exp of experiments) {
    const page = await context.newPage();
    await page.goto(exp.url, { waitUntil: "networkidle" });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: `experiments/${exp.name}/screenshots/generated.png`,
      fullPage: true,
    });
    console.log(`Screenshot saved for ${exp.name}`);
    await page.close();
  }

  await browser.close();
  console.log("All screenshots captured");
})();
