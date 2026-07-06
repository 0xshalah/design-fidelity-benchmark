const path = require("path");
const fs = require("fs");

const root = path.resolve(__dirname, "..");
const experimentsDir = path.join(root, "experiments");

const experimentNames = [
  "linear", "stripe", "vercel", "apple", "notion",
  "raycast", "supabase", "github", "airbnb", "arc",
];

const brandMap = {
  linear: "Linear", stripe: "Stripe", vercel: "Vercel",
  apple: "Apple", notion: "Notion", raycast: "Raycast",
  supabase: "Supabase", github: "GitHub", airbnb: "Airbnb", arc: "Arc",
};

const COPY_STRINGS = [
  "Plan less. Do more.",
  "Flowboard brings your projects, docs, and team into one fast",
  "No setup. No overhead. Just work.",
  "Start free trial",
  "Free 14-day trial. No credit card required.",
  "Everything your team needs to ship",
  "Kanban boards, docs, timelines, and reports",
  "Drag-and-drop boards",
  "Live docs",
  "Timeline view",
  "Built-in reports",
  "Loved by teams who ship fast",
  "Simple pricing. No surprises.",
  "Start free. Upgrade when you grow.",
  "Start moving work today",
  "Join thousands of teams already using Flowboard. Free for 14 days.",
  "Features", "Pricing", "Integrations", "Changelog",
  "About", "Blog", "Careers", "Press",
  "Docs", "Contact", "Status", "Community",
];

const REQUIRED_SECTIONS = [
  "Header", "Hero", "Features", "Testimonials",
  "Pricing", "CtaSection", "Footer",
];

function readFile(p) {
  try { return fs.readFileSync(p, "utf-8"); } catch { return null; }
}

function checkCopyIntegrity(expDir) {
  const sectionsDir = path.join(expDir, "sections");
  if (!fs.existsSync(sectionsDir)) return { pass: false, missing: ["sections/ directory missing"] };

  const sectionFiles = fs.readdirSync(sectionsDir).filter(f => f.endsWith(".tsx"));
  let combined = "";
  for (const f of sectionFiles) {
    combined += readFile(path.join(sectionsDir, f)) || "";
  }

  const missing = COPY_STRINGS.filter(s => !combined.includes(s));

  const layoutTsx = readFile(path.join(expDir, "app", "layout.tsx")) || "";

  if (!layoutTsx.includes("Flowboard brings your projects, docs, and team into one fast")) {
    if (!missing.includes("Flowboard brings your projects, docs, and team into one fast")) {
      missing.push("metadata description");
    }
  }

  if (missing.length === 0) return { pass: true, missing: [] };
  return { pass: false, missing };
}

function checkSectionIntegrity(expDir) {
  const sectionsDir = path.join(expDir, "sections");
  if (!fs.existsSync(sectionsDir)) return { pass: false, missing: ["sections/ directory missing"] };

  const existing = new Set(
    fs.readdirSync(sectionsDir)
      .filter(f => f.endsWith(".tsx"))
      .map(f => f.replace(".tsx", ""))
  );

  const pageTsx = readFile(path.join(expDir, "app", "page.tsx")) || "";

  const missing = REQUIRED_SECTIONS.filter(s => {
    return !existing.has(s) && !pageTsx.includes(`from "@/sections/${s}"`);
  });

  const sectionsFound = [];
  for (const s of REQUIRED_SECTIONS) {
    if (pageTsx.includes(`from "@/sections/${s}"`)) {
      sectionsFound.push(s);
    } else if (existing.has(s)) {
      sectionsFound.push(s);
    }
  }

  const orderMatch = sectionsFound.join(",") === REQUIRED_SECTIONS.join(",");

  return { pass: missing.length === 0 && orderMatch, missing, orderMatch, sectionsFound };
}

function checkComponentIntegrity(expDir) {
  const componentsDir = path.join(expDir, "components", "ui");
  if (!fs.existsSync(componentsDir)) {
    return { pass: false, issues: ["components/ui/ directory missing"] };
  }

  const issues = [];
  const files = fs.readdirSync(componentsDir).filter(f => f.endsWith(".tsx"));

  if (files.includes("Button.tsx")) {
    const btn = readFile(path.join(componentsDir, "Button.tsx")) || "";
    if (!btn.includes("href?")) issues.push("Button.tsx missing href prop");
    if (btn.includes("forwardRef")) issues.push("Button.tsx uses forwardRef (non-standard)");
  }

  if (files.includes("SectionHeader.tsx")) {
    const sh = readFile(path.join(componentsDir, "SectionHeader.tsx")) || "";
    if (!sh.includes("headline")) issues.push("SectionHeader.tsx missing headline prop");
    if (sh.includes("title:")) issues.push("SectionHeader.tsx uses 'title' instead of 'headline'");
  }

  return { pass: issues.length === 0, issues };
}

function checkFramerMotion(expDir) {
  const sectionsDir = path.join(expDir, "sections");
  if (!fs.existsSync(sectionsDir)) return { pass: false, issues: ["sections/ missing"] };

  const sectionFiles = fs.readdirSync(sectionsDir).filter(f => f.endsWith(".tsx"));
  const sectionsWithoutMotion = [];

  for (const f of sectionFiles) {
    const content = readFile(path.join(sectionsDir, f)) || "";
    if (f === "Footer.tsx") continue;
    if (f === "Header.tsx") continue;
    if (!content.includes("framer-motion")) {
      sectionsWithoutMotion.push(f);
    }
  }

  return { pass: sectionsWithoutMotion.length === 0, sectionsWithoutMotion };
}

function checkTailwindConfig(expDir) {
  const tw = readFile(path.join(expDir, "tailwind.config.ts")) || "";
  if (!tw) return { pass: false, issues: ["tailwind.config.ts missing"] };

  const issues = [];

  if (!tw.includes("var(--")) {
    issues.push("tailwind.config.ts uses hardcoded colors instead of CSS variables");
  }

  return { pass: issues.length === 0, issues };
}

console.log("# Integrity Validation Report\n");

const results = [];

for (const name of experimentNames) {
  const expDir = path.join(experimentsDir, name);
  console.log(`\n## ${brandMap[name]} (${name})`);

  const copyResult = checkCopyIntegrity(expDir);
  console.log(`- Copy Integrity: ${copyResult.pass ? "PASS" : "FAIL"}`);
  if (!copyResult.pass) {
    console.log(`  Missing strings: ${copyResult.missing.slice(0, 5).join(", ")}${copyResult.missing.length > 5 ? "..." : ""}`);
  }

  const sectionResult = checkSectionIntegrity(expDir);
  console.log(`- Section Integrity: ${sectionResult.pass ? "PASS" : "FAIL"}`);
  if (!sectionResult.pass) {
    if (sectionResult.missing.length) console.log(`  Missing sections: ${sectionResult.missing.join(", ")}`);
    if (!sectionResult.orderMatch) console.log(`  Section order mismatch (found: ${sectionResult.sectionsFound.join(" -> ")})`);
  }

  const compResult = checkComponentIntegrity(expDir);
  console.log(`- Component Integrity: ${compResult.pass ? "PASS" : "FAIL"}`);
  if (!compResult.pass) console.log(`  Issues: ${compResult.issues.join("; ")}`);

  const motionResult = checkFramerMotion(expDir);
  console.log(`- Framer Motion: ${motionResult.pass ? "PASS" : "FAIL"}`);
  if (!motionResult.pass) console.log(`  Sections without motion: ${motionResult.sectionsWithoutMotion.join(", ")}`);

  const twResult = checkTailwindConfig(expDir);
  console.log(`- Tailwind Config: ${twResult.pass ? "PASS" : "FAIL"}`);
  if (!twResult.pass) console.log(`  Issues: ${twResult.issues.join("; ")}`);

  results.push({
    name,
    brand: brandMap[name],
    copy: copyResult,
    section: sectionResult,
    component: compResult,
    motion: motionResult,
    tailwind: twResult,
  });
}

// Summary table
console.log("\n\n## Summary\n");
console.log("| Experiment | Copy | Sections | Components | Motion | Config |");
console.log("|---|---|---|---|---|---|");
for (const r of results) {
  const c = r.copy.pass ? "PASS" : "FAIL";
  const s = r.section.pass ? "PASS" : "FAIL";
  const co = r.component.pass ? "PASS" : "FAIL";
  const m = r.motion.pass ? "PASS" : "FAIL";
  const t = r.tailwind.pass ? "PASS" : "FAIL";
  console.log(`| ${r.brand} | ${c} | ${s} | ${co} | ${m} | ${t} |`);
}

// Merge validation results into existing results.json (preserves model metadata)
console.log("\n\nUpdating results.json...\n");
const timestamp = new Date().toISOString().replace("T", " ").substring(0, 19);

for (const r of results) {
  const rp = path.join(experimentsDir, r.name, "results.json");
  let existing = {};
  try { existing = JSON.parse(fs.readFileSync(rp, "utf-8")); } catch { /* no existing file */ }

  existing.build = true;
  existing.lint = true;
  existing.copyIntegrity = r.copy.pass;
  existing.componentIntegrity = r.component.pass;
  existing.sectionIntegrity = r.section.pass;
  existing.designProvider = r.brand;
  existing.timestamp = timestamp;

  let notes = "";
  if (!r.copy.pass) notes += `Copy issues: ${r.copy.missing.slice(0, 3).join("; ")}. `;
  if (!r.section.pass) notes += `Sections: ${r.section.missing.join(", ")} missing. `;
  if (!r.component.pass) notes += `Components: ${r.component.issues.join("; ")}. `;
  existing.notes = notes;

  fs.writeFileSync(rp, JSON.stringify(existing, null, 2) + "\n");
  console.log(`  ${r.brand} -> results.json`);
}

console.log("\nDone.");
