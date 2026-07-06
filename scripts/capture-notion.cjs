const { chromium } = require("playwright");
const path = require("path");

const root = path.resolve(__dirname, "..");

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  // Only notion needs re-capture
  const expDir = path.join(root, "experiments", "notion");
  const server = require("child_process").spawn("npx", ["next", "start", "-p", "3054"], {
    cwd: expDir, stdio: "pipe", shell: true,
  });

  const url = "http://localhost:3054";
  const start = Date.now();
  while (Date.now() - start < 30000) {
    try { await fetch(url); break; } catch {}
    await new Promise(r => setTimeout(r, 500));
  }

  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(expDir, "screenshots", "generated.png"), fullPage: true });
  console.log("Notion screenshot saved");
  await page.close();
  server.kill("SIGTERM");
  await browser.close();
}
main();
