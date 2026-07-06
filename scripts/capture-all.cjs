const { chromium } = require("playwright");
const { execSync, spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

const experiments = [
  { name: "linear", port: 3050 },
  { name: "stripe", port: 3051 },
  { name: "vercel", port: 3052 },
  { name: "apple", port: 3053 },
  { name: "notion", port: 3054 },
  { name: "raycast", port: 3020 },
  { name: "supabase", port: 3030 },
  { name: "arc", port: 3031 },
  { name: "github", port: 3040 },
  { name: "airbnb", port: 3041 },
];

const root = path.resolve(__dirname, "..");

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server at ${url} did not start within ${timeoutMs}ms`);
}

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  for (const exp of experiments) {
    const expDir = path.join(root, "experiments", exp.name);
    const screenshotsDir = path.join(expDir, "screenshots");
    ensureDir(screenshotsDir);

    console.log(`\n--- ${exp.name} (port ${exp.port}) ---`);

    const server = spawn("npx", ["next", "start", "-p", String(exp.port)], {
      cwd: expDir,
      stdio: "pipe",
      shell: true,
    });

    try {
      const url = `http://localhost:${exp.port}`;
      await waitForServer(url);
      console.log(`  Server ready at ${url}`);

      const page = await context.newPage();
      await page.goto(url, { waitUntil: "networkidle" });
      await page.waitForTimeout(1000);

      const screenshotPath = path.join(screenshotsDir, "generated.png");
      await page.screenshot({ path: screenshotPath, fullPage: true });
      const stats = fs.statSync(screenshotPath);
      console.log(`  Screenshot saved (${(stats.size / 1024).toFixed(1)} KB)`);

      await page.close();
    } catch (err) {
      console.error(`  FAILED: ${err.message}`);
    } finally {
      server.kill("SIGTERM");
      await new Promise((r) => setTimeout(r, 1000));
    }
  }

  await browser.close();
  console.log("\nAll screenshots captured");
})();
