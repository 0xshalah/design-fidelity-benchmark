/**
 * scripts/capture-screenshots.ts
 *
 * Automated full-page screenshot capture using Playwright.
 *
 * For each experiment:
 *   1. Start the Next.js production server (npm run start) on a unique port
 *   2. Navigate to the page with a 1440×900 viewport at 2x scale
 *   3. Capture a full-page screenshot
 *   4. Kill the server
 *
 * Output: experiments/<name>/screenshots/generated.png
 *
 * Usage:
 *   npx tsx scripts/capture-screenshots.ts              # all experiments
 *   npx tsx scripts/capture-screenshots.ts stripe       # single experiment
 *
 * Exports:
 *   - captureScreenshots(experiments?: string[]): Promise<void>
 */

import { spawn, execSync } from "child_process";
import { existsSync, mkdirSync } from "fs";
import { join } from "path";
import {
  experimentDir,
  experimentFile,
  listExperiments,
  ALL_EXPERIMENTS,
} from "./lib/experiments";

// Port assignments — each experiment gets a unique port to avoid conflicts
const PORTS: Record<string, number> = {
  linear: 3050,
  stripe: 3051,
  vercel: 3052,
  apple: 3053,
  notion: 3054,
  raycast: 3020,
  supabase: 3030,
  arc: 3031,
  github: 3040,
  airbnb: 3041,
};

const VIEWPORT = { width: 1440, height: 900 };
const DEVICE_SCALE_FACTOR = 2;

/**
 * Wait for a server to be ready by polling the URL.
 */
async function waitForServer(url: string, timeoutMs = 30000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status > 0) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server at ${url} did not start within ${timeoutMs}ms`);
}

/**
 * Capture screenshots for one or more experiments.
 * @param experiments Array of experiment names, or undefined for all.
 */
export async function captureScreenshots(
  experiments?: string[]
): Promise<void> {
  const names = experiments && experiments.length > 0 ? experiments : listExperiments();

  // Dynamic import of playwright (may not be installed in all environments)
  let chromium: any;
  try {
    const pw = await import("playwright");
    chromium = pw.chromium;
  } catch {
    console.error("  ✗ Playwright not installed. Run: npx playwright install chromium");
    throw new Error("Playwright not available");
  }

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: DEVICE_SCALE_FACTOR,
  });

  for (const name of names) {
    const dir = experimentDir(name);
    const port = PORTS[name] || 3000 + names.indexOf(name);
    const screenshotsDir = experimentFile(name, "screenshots");

    if (!existsSync(screenshotsDir)) {
      mkdirSync(screenshotsDir, { recursive: true });
    }

    console.log(`\n  → ${name} (port ${port})`);

    // Start production server
    const server = spawn("npx", ["next", "start", "-p", String(port)], {
      cwd: dir,
      stdio: "pipe",
      shell: true,
    });

    try {
      const url = `http://localhost:${port}`;
      await waitForServer(url);

      const page = await context.newPage();
      await page.goto(url, { waitUntil: "networkidle" });
      await page.waitForTimeout(1000);

      const screenshotPath = join(screenshotsDir, "generated.png");
      await page.screenshot({ path: screenshotPath, fullPage: true });

      console.log(`    ✓ Screenshot saved`);
      await page.close();
    } catch (err: any) {
      console.error(`    ✗ Failed: ${err.message}`);
    } finally {
      server.kill("SIGTERM");
      await new Promise((r) => setTimeout(r, 1000));
    }
  }

  await browser.close();
  console.log(`\n  Captured ${names.length} screenshots\n`);
}

// CLI entry point
if (process.argv[1] && process.argv[1].includes("capture-screenshots")) {
  const args = process.argv.slice(2);
  const experiments = args.length > 0 ? args : undefined;
  captureScreenshots(experiments).catch((err) => {
    console.error("Fatal:", err);
    process.exit(1);
  });
}
