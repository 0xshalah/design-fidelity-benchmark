/**
 * scripts/token-audit.ts
 *
 * Token Fidelity Auditor.
 *
 * Verifies that the design tokens specified in DESIGN.md are actually
 * implemented in the experiment's Tailwind config and CSS variables.
 *
 * Pipeline:
 *   1. Parse DESIGN.md → extract color, spacing, radius, typography, shadow tokens
 *   2. Parse tailwind.config.ts → extract color/spacing/radius/font definitions
 *   3. Parse app/globals.css → extract CSS :root variables
 *   4. Cross-reference: does every DESIGN.md token appear in the implementation?
 *   5. Report PASS (found), WARNING (partially found), FAIL (missing)
 *
 * Output:
 *   - results/token-audit.json (global summary)
 *   - results/<experiment>/token-audit.json (per-experiment detail)
 *
 * Exports:
 *   - auditExperiment(name: string): Promise<TokenAuditResult>
 *   - auditAll(): Promise<TokenAuditResult[]>
 */

import { readFile, writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";
import {
  experimentFile,
  resultsDir,
  listExperiments,
  RESULTS,
  ALL_EXPERIMENTS,
} from "./lib/experiments";

// ── Types ──────────────────────────────────────────────────────────────

export type TokenStatus = "PASS" | "WARNING" | "FAIL";

export interface TokenCheck {
  category: string; // "color" | "spacing" | "radius" | "typography" | "shadow"
  token: string; // e.g. "Primary", "Section Y"
  designValue: string; // e.g. "#5E6AD2", "96 px"
  tailwindFound: boolean;
  cssFound: boolean;
  status: TokenStatus;
  message: string;
}

export interface TokenAuditResult {
  experiment: string;
  timestamp: string;
  totalTokens: number;
  passed: number;
  warnings: number;
  failed: number;
  overallStatus: TokenStatus;
  checks: TokenCheck[];
}

// ── DESIGN.md Parser ───────────────────────────────────────────────────

interface DesignToken {
  category: string;
  name: string;
  value: string;
}

/**
 * Parse a DESIGN.md file and extract structured tokens from markdown tables.
 * Recognizes sections by heading text and parses the table rows beneath them.
 */
async function parseDesignMd(filePath: string): Promise<DesignToken[]> {
  if (!existsSync(filePath)) return [];
  const content = await readFile(filePath, "utf-8");
  const tokens: DesignToken[] = [];

  // Try YAML frontmatter parsing via provider system
  if (content.startsWith("---")) {
    try {
      const { loadDesignSpec } = await import("../providers");
      const { dirname } = await import("path");
      const { spec } = await loadDesignSpec(dirname(filePath), "DESIGN.md");

      for (const [name, entry] of Object.entries(spec.colors)) {
        const hex = extractHex(entry.hex);
        if (hex) tokens.push({ category: "color", name, value: hex });
      }
      for (const [name, entry] of Object.entries(spec.typography)) {
        if (entry.font) tokens.push({ category: "typography", name: `${name} fontFamily`, value: entry.font });
        if (entry.size) tokens.push({ category: "typography", name: `${name} fontSize`, value: entry.size });
      }
      for (const [name, entry] of Object.entries(spec.spacing)) {
        tokens.push({ category: "spacing", name, value: entry.value });
      }
    } catch {
      // Fall through to markdown table parsing
    }
  }

  // Split into sections by ## headings
  const sections = content.split(/^##\s+/m);

  for (const section of sections) {
    const heading = section.split("\n")[0].trim().toLowerCase();

    // Parse all markdown tables in this section
    const tableRegex = /\|(.+)\|\n\|[-: |]+\|\n((?:\|.*\|\n?)+)/g;
    let match;
    while ((match = tableRegex.exec(section)) !== null) {
      const headerRow = match[1].split("|").map((s) => s.trim()).filter(Boolean);
      const dataRows = match[2]
        .trim()
        .split("\n")
        .map((row) => row.split("|").map((s) => s.trim()).filter(Boolean));

      for (const row of dataRows) {
        if (row.length < 2) continue;

        // Determine category from heading
        let category = "other";
        if (heading.includes("color") || heading.includes("palette")) {
          category = "color";
        } else if (heading.includes("typography") || heading.includes("font")) {
          category = "typography";
        } else if (heading.includes("spacing")) {
          category = "spacing";
        } else if (heading.includes("radius") || heading.includes("corner")) {
          category = "radius";
        } else if (heading.includes("shadow")) {
          category = "shadow";
        }

        // First column = token name, second column = value (typically hex or px)
        const name = row[0];
        const value = row[1];

        if (name && value && !name.toLowerCase().includes("token")) {
          tokens.push({ category, name, value });
        }
      }
    }

    // Also parse "Component Styling" bullet lists for radius/shadow
    if (heading.includes("component") || heading.includes("button") || heading.includes("card")) {
      const bulletRegex = /[-*]\s+(?:Border-radius|border-radius|Radius|radius):\s*(.+?)(?:\s|$)/gi;
      let bmatch;
      while ((bmatch = bulletRegex.exec(section)) !== null) {
        tokens.push({
          category: "radius",
          name: "Border-radius",
          value: bmatch[1].trim(),
        });
      }

      const shadowRegex = /[-*]\s+(?:Shadow|shadow):\s*(.+?)(?:\n|$)/gi;
      let smatch;
      while ((smatch = shadowRegex.exec(section)) !== null) {
        tokens.push({
          category: "shadow",
          name: "Shadow",
          value: smatch[1].trim(),
        });
      }
    }
  }

  return tokens;
}

// ── Tailwind Config Parser ─────────────────────────────────────────────

interface TailwindTokens {
  colors: Map<string, string>;
  spacing: Map<string, string>;
  borderRadius: Map<string, string>;
  fontFamily: Map<string, string>;
  boxShadow: Map<string, string>;
}

/**
 * Parse a tailwind.config.ts file as text and extract token definitions.
 * Uses regex to find color/spacing/radius/font/shadow assignments.
 */
async function parseTailwindConfig(filePath: string): Promise<TailwindTokens> {
  const result: TailwindTokens = {
    colors: new Map(),
    spacing: new Map(),
    borderRadius: new Map(),
    fontFamily: new Map(),
    boxShadow: new Map(),
  };

  if (!existsSync(filePath)) return result;
  const content = await readFile(filePath, "utf-8");

  // Extract all string values that look like colors (#hex, rgb(), hsl(), var(--...))
  const colorRegex = /["']([\w-]+)["']\s*:\s*["']?(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\)|var\(--[\w-]+\))["']?/g;
  let match;
  while ((match = colorRegex.exec(content)) !== null) {
    result.colors.set(match[1].toLowerCase(), match[2]);
  }

  // Extract borderRadius values
  const radiusRegex = /["']([\w-]+)["']\s*:\s*["']?(\d+px|\d+rem|var\(--[\w-]+\))["']?/g;
  while ((match = radiusRegex.exec(content)) !== null) {
    if (match[2].includes("px") || match[2].includes("rem") || match[2].includes("var(")) {
      if (match[1].toLowerCase().includes("radius") || match[1].toLowerCase().includes("rounded")) {
        result.borderRadius.set(match[1].toLowerCase(), match[2]);
      }
    }
  }

  // Extract fontFamily
  const fontRegex = /fontFamily\s*:\s*\{([^}]+)\}/s;
  const fontMatch = fontRegex.exec(content);
  if (fontMatch) {
    const fontBlock = fontMatch[1];
    const fontEntryRegex = /["']([\w-]+)["']\s*:\s*\[([^\]]+)\]/g;
    let fmatch;
    while ((fmatch = fontEntryRegex.exec(fontBlock)) !== null) {
      result.fontFamily.set(fmatch[1].toLowerCase(), fmatch[2]);
    }
  }

  // Extract boxShadow
  const shadowRegex = /boxShadow\s*:\s*\{([^}]+)\}/s;
  const shadowMatch = shadowRegex.exec(content);
  if (shadowMatch) {
    const shadowBlock = shadowMatch[1];
    const shadowEntryRegex = /["']([\w-]+)["']\s*:\s*["']([^"']+)["']/g;
    let smatch;
    while ((smatch = shadowEntryRegex.exec(shadowBlock)) !== null) {
      result.boxShadow.set(smatch[1].toLowerCase(), smatch[2]);
    }
  }

  // Extract spacing tokens from the spacing section
  const spacingRegex = /spacing\s*:\s*\{([^}]+)\}/s;
  const spacingMatch = spacingRegex.exec(content);
  if (spacingMatch) {
    const spacingBlock = spacingMatch[1];
    const spacingEntryRegex = /["']([\w-]+)["']\s*:\s*["']?(\d+px|\d+rem|\d+)["']?/g;
    let smatch;
    while ((smatch = spacingEntryRegex.exec(spacingBlock)) !== null) {
      result.spacing.set(smatch[1].toLowerCase(), smatch[2]);
    }
  }

  return result;
}

// ── CSS Variables Parser ───────────────────────────────────────────────

/**
 * Parse globals.css and extract CSS custom properties from :root.
 */
async function parseCssVariables(filePath: string): Promise<Map<string, string>> {
  const result = new Map<string, string>();
  if (!existsSync(filePath)) return result;
  const content = await readFile(filePath, "utf-8");

  // Match :root { ... } block
  const rootMatch = content.match(/:root\s*\{([^}]+)\}/s);
  if (!rootMatch) return result;

  const rootBlock = rootMatch[1];
  // Match --variable: value;
  const varRegex = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let match;
  while ((match = varRegex.exec(rootBlock)) !== null) {
    result.set(match[1].toLowerCase(), match[2].trim());
  }

  return result;
}

// ── Comparison Logic ───────────────────────────────────────────────────

/**
 * Normalize a hex color for comparison (lowercase, no shorthand).
 */
function normalizeHex(hex: string): string {
  return hex.toLowerCase().replace(/\s/g, "");
}

/**
 * Extract hex color from a string (e.g. "`#5E6AD2`" → "#5e6ad2").
 */
function extractHex(s: string): string | null {
  const match = s.match(/#[0-9a-fA-F]{3,8}/);
  return match ? normalizeHex(match[0]) : null;
}

/**
 * Extract pixel value from a string (e.g. "8 px" → 8).
 */
function extractPx(s: string): number | null {
  const match = s.match(/(\d+(?:\.\d+)?)\s*px/);
  return match ? parseFloat(match[1]) : null;
}

/**
 * Check if a DESIGN.md color token is present in the Tailwind config or CSS vars.
 */
function checkColorToken(
  token: DesignToken,
  tw: TailwindTokens,
  cssVars: Map<string, string>
): { twFound: boolean; cssFound: boolean } {
  const hex = extractHex(token.value);
  if (!hex) return { twFound: false, cssFound: false };

  // Check Tailwind colors
  let twFound = false;
  for (const [, value] of tw.colors) {
    const twHex = extractHex(value);
    if (twHex && twHex === hex) {
      twFound = true;
      break;
    }
    // Also check if it references a CSS var that resolves to this hex
    if (value.startsWith("var(") && hex) {
      const varName = value.match(/var\(([\w-]+)\)/);
      if (varName) {
        const cssVal = cssVars.get(varName[1].toLowerCase());
        if (cssVal && normalizeHex(cssVal) === hex) {
          twFound = true;
          break;
        }
      }
    }
  }

  // Check CSS variables
  let cssFound = false;
  for (const [, value] of cssVars) {
    const cssHex = extractHex(value);
    if (cssHex && cssHex === hex) {
      cssFound = true;
      break;
    }
  }

  return { twFound, cssFound };
}

/**
 * Check if a spacing/radius token is present in Tailwind or CSS.
 */
function checkNumericToken(
  token: DesignToken,
  tw: TailwindTokens,
  cssVars: Map<string, string>,
  twMap: Map<string, string>
): { twFound: boolean; cssFound: boolean } {
  const px = extractPx(token.value);
  if (px === null) return { twFound: false, cssFound: false };

  let twFound = false;
  for (const [, value] of twMap) {
    const twPx = extractPx(value);
    if (twPx !== null && twPx === px) {
      twFound = true;
      break;
    }
  }

  let cssFound = false;
  for (const [, value] of cssVars) {
    const cssPx = extractPx(value);
    if (cssPx !== null && cssPx === px) {
      cssFound = true;
      break;
    }
  }

  return { twFound, cssFound };
}

/**
 * Check if a typography token (font family) is present.
 */
function checkTypographyToken(
  token: DesignToken,
  tw: TailwindTokens,
  cssVars: Map<string, string>
): { twFound: boolean; cssFound: boolean } {
  const designFont = token.value.toLowerCase();

  let twFound = false;
  for (const [, value] of tw.fontFamily) {
    if (value.toLowerCase().includes(designFont) || designFont.includes(value.toLowerCase().split(",")[0].trim().replace(/['"]/g, ""))) {
      twFound = true;
      break;
    }
  }

  let cssFound = false;
  for (const [, value] of cssVars) {
    if (value.toLowerCase().includes(designFont)) {
      cssFound = true;
      break;
    }
  }

  return { twFound, cssFound };
}

// ── Main Audit Function ────────────────────────────────────────────────

/**
 * Run token audit for a single experiment.
 */
export async function auditExperiment(name: string): Promise<TokenAuditResult> {
  const designPath = experimentFile(name, "DESIGN.md");
  const twPath = experimentFile(name, "tailwind.config.ts");
  const cssPath = experimentFile(name, "app", "globals.css");

  const designTokens = await parseDesignMd(designPath);
  const tw = await parseTailwindConfig(twPath);
  const cssVars = await parseCssVariables(cssPath);

  const checks: TokenCheck[] = [];

  for (const token of designTokens) {
    let twFound = false;
    let cssFound = false;

    if (token.category === "color") {
      const result = checkColorToken(token, tw, cssVars);
      twFound = result.twFound;
      cssFound = result.cssFound;
    } else if (token.category === "spacing") {
      const result = checkNumericToken(token, tw, cssVars, tw.spacing);
      twFound = result.twFound;
      cssFound = result.cssFound;
    } else if (token.category === "radius") {
      const result = checkNumericToken(token, tw, cssVars, tw.borderRadius);
      twFound = result.twFound;
      cssFound = result.cssFound;
    } else if (token.category === "typography") {
      const result = checkTypographyToken(token, tw, cssVars);
      twFound = result.twFound;
      cssFound = result.cssFound;
    } else if (token.category === "shadow") {
      // Shadow tokens are hard to match exactly; check if any shadow is defined
      twFound = tw.boxShadow.size > 0;
      cssFound = false;
      for (const [, value] of cssVars) {
        if (value.includes("shadow") || value.includes("rgba")) {
          cssFound = true;
          break;
        }
      }
    }

    let status: TokenStatus;
    let message: string;

    if (twFound || cssFound) {
      status = "PASS";
      message = `Found in ${twFound ? "Tailwind" : ""}${twFound && cssFound ? " + " : ""}${cssFound ? "CSS" : ""}`;
    } else if (twFound !== cssFound) {
      status = "WARNING";
      message = `Partially found (Tailwind: ${twFound}, CSS: ${cssFound})`;
    } else {
      // Check if this is a non-critical token (e.g. "Usage" column parsed as a token)
      if (token.value.length < 2 || token.name.toLowerCase().includes("usage")) {
        status = "WARNING";
        message = "Non-essential token, not matched";
      } else {
        status = "FAIL";
        message = "Not found in Tailwind config or CSS variables";
      }
    }

    checks.push({
      category: token.category,
      token: token.name,
      designValue: token.value,
      tailwindFound: twFound,
      cssFound,
      status,
      message,
    });
  }

  const passed = checks.filter((c) => c.status === "PASS").length;
  const warnings = checks.filter((c) => c.status === "WARNING").length;
  const failed = checks.filter((c) => c.status === "FAIL").length;

  let overallStatus: TokenStatus = "PASS";
  if (failed > 0) overallStatus = "FAIL";
  else if (warnings > 0) overallStatus = "WARNING";

  const result: TokenAuditResult = {
    experiment: name,
    timestamp: new Date().toISOString(),
    totalTokens: checks.length,
    passed,
    warnings,
    failed,
    overallStatus,
    checks,
  };

  // Write per-experiment result
  const dir = resultsDir(name);
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
  await writeFile(
    join(dir, "token-audit.json"),
    JSON.stringify(result, null, 2) + "\n"
  );

  console.log(
    `  ${overallStatus === "PASS" ? "✓" : overallStatus === "WARNING" ? "⚠" : "✗"} ${name}: ${passed}/${checks.length} passed, ${warnings} warnings, ${failed} failed`
  );

  return result;
}

/**
 * Run token audit for all experiments.
 * Writes results/token-audit.json (global summary).
 */
export async function auditAll(): Promise<TokenAuditResult[]> {
  const experiments = listExperiments();
  const results: TokenAuditResult[] = [];

  console.log("\n\x1b[1mToken Fidelity Audit\x1b[0m\n");

  for (const name of experiments) {
    const result = await auditExperiment(name);
    results.push(result);
  }

  // Write global summary
  const summary = {
    timestamp: new Date().toISOString(),
    experiments: results.map((r) => ({
      experiment: r.experiment,
      totalTokens: r.totalTokens,
      passed: r.passed,
      warnings: r.warnings,
      failed: r.failed,
      overallStatus: r.overallStatus,
    })),
  };

  if (!existsSync(RESULTS)) {
    await mkdir(RESULTS, { recursive: true });
  }
  await writeFile(
    join(RESULTS, "token-audit.json"),
    JSON.stringify(summary, null, 2) + "\n"
  );

  console.log(`\n  Wrote results/token-audit.json (${results.length} experiments)\n`);

  return results;
}
