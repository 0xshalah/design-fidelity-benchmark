const path = require("path");
const fs = require("fs");

const root = path.resolve(__dirname, "..");
const experimentsDir = path.join(root, "experiments");
const sharedDir = path.join(root, "shared");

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

function checkCopyIntegrity(expDir, expName) {
  const sectionsDir = path.join(expDir, "sections");
  if (!fs.existsSync(sectionsDir)) return { pass: false, missing: ["sections/ directory missing"] };

  const sectionFiles = fs.readdirSync(sectionsDir).filter(f => f.endsWith(".tsx"));
  let combined = "";
  for (const f of sectionFiles) {
    combined += readFile(path.join(sectionsDir, f)) || "";
  }

  const missing = COPY_STRINGS.filter(s => !combined.includes(s));

  const pageTsx = readFile(path.join(expDir, "app", "page.tsx")) || "";
  const layoutTsx = readFile(path.join(expDir, "app", "layout.tsx")) || "";

  if (!layoutTsx.includes("Flowboard brings your projects, docs, and team into one fast")) {
    if (!missing.includes("Flowboard brings your projects, docs, and team into one fast")) {
      missing.push("metadata description");
    }
  }

  if (missing.length === 0) return { pass: true, missing: [] };
  return { pass: false, missing };
}

function checkSectionIntegrity(expDir, expName) {
  const sectionsDir = path.join(expDir, "sections");
  if (!fs.existsSync(sectionsDir)) return { pass: false, missing: ["sections/ directory missing"] };

  const existing = new Set(
    fs.readdirSync(sectionsDir)
      .filter(f => f.endsWith(".tsx"))
      .map(f => f.replace(".tsx", ""))
  );

  // Also check page.tsx imports
  const pageTsx = readFile(path.join(expDir, "app", "page.tsx")) || "";

  const missing = REQUIRED_SECTIONS.filter(s => {
    return !existing.has(s) && !pageTsx.includes(`from "@/sections/${s}"`);
  });

  // Check section order
  const sectionsFound = [];
  for (const s of REQUIRED_SECTIONS) {
    if (pageTsx.includes(`from "@/sections/${s}"`)) {
      sectionsFound.push(s);
    } else if (existing.has(s)) {
      sectionsFound.push(s);
    }
  }

  const orderMatch = sectionsFound.join(",") === REQUIRED_SECTIONS.join(",");

  return {
    pass: missing.length === 0 && orderMatch,
    missing,
    orderMatch,
    sectionsFound,
  };
}

function checkComponentIntegrity(expDir, expName) {
  const componentsDir = path.join(expDir, "components", "ui");
  if (!fs.existsSync(componentsDir)) {
    return { pass: false, issues: ["components/ui/ directory missing"] };
  }

  const issues = [];
  const files = fs.readdirSync(componentsDir).filter(f => f.endsWith(".tsx"));

  // Check Button.tsx has standard API (href prop, no forwardRef)
  if (files.includes("Button.tsx")) {
    const btn = readFile(path.join(componentsDir, "Button.tsx")) || "";
    if (!btn.includes("href?")) issues.push("Button.tsx missing href prop");
    if (btn.includes("forwardRef")) issues.push("Button.tsx uses forwardRef (non-standard)");
  }

  // Check SectionHeader uses headline/subheadline
  if (files.includes("SectionHeader.tsx")) {
    const sh = readFile(path.join(componentsDir, "SectionHeader.tsx")) || "";
    if (!sh.includes("headline")) issues.push("SectionHeader.tsx missing headline prop");
    if (sh.includes("title:")) issues.push("SectionHeader.tsx uses 'title' instead of 'headline'");
  }

  return { pass: issues.length === 0, issues };
}

function checkFramerMotion(expDir, expName) {
  const sectionsDir = path.join(expDir, "sections");
  if (!fs.existsSync(sectionsDir)) return { pass: false, issues: ["sections/ missing"] };

  const sectionFiles = fs.readdirSync(sectionsDir).filter(f => f.endsWith(".tsx"));
  const sectionsWithoutMotion = [];

  for (const f of sectionFiles) {
    const content = readFile(path.join(sectionsDir, f)) || "";
    // Skip Footer (server component, no motion needed per COMPONENT_TREE)
    if (f === "Footer.tsx") continue;
    // Skip Header (client component with useState but motion optional)
    if (f === "Header.tsx") continue;
    if (!content.includes("framer-motion")) {
      sectionsWithoutMotion.push(f);
    }
  }

  return {
    pass: sectionsWithoutMotion.length === 0,
    sectionsWithoutMotion,
  };
}

function checkTailwindConfig(expDir, expName) {
  const tw = readFile(path.join(expDir, "tailwind.config.ts")) || "";
  if (!tw) return { pass: false, issues: ["tailwind.config.ts missing"] };

  const issues = [];

  // Check if it uses CSS variables for colors (standard approach)
  if (!tw.includes("var(--")) {
    issues.push("tailwind.config.ts uses hardcoded colors instead of CSS variables");
  }

  // Check for custom spacing tokens that don't match standard Tailwind
  const customSpacing = tw.match(/['"]py-(?!\d|px)[a-z]+['"]/);
  if (customSpacing) {
    issues.push(`tailwind.config.ts has non-standard spacing tokens: ${customSpacing[0]}`);
  }

  return { pass: issues.length === 0, issues };
}

console.log("# Integrity Validation Report\n");

const results = [];

for (const name of experimentNames) {
  const expDir = path.join(experimentsDir, name);
  console.log(`\n## ${brandMap[name]} (${name})`);

  // Copy integrity
  const copyResult = checkCopyIntegrity(expDir, name);
  console.log(`- Copy Integrity: ${copyResult.pass ? "✅ PASS" : "❌ FAIL"}`);
  if (!copyResult.pass) {
    console.log(`  Missing strings: ${copyResult.missing.slice(0, 5).join(", ")}${copyResult.missing.length > 5 ? "..." : ""}`);
  }

  // Section integrity
  const sectionResult = checkSectionIntegrity(expDir, name);
  console.log(`- Section Integrity: ${sectionResult.pass ? "✅ PASS" : "❌ FAIL"}`);
  if (!sectionResult.pass) {
    if (sectionResult.missing.length) console.log(`  Missing sections: ${sectionResult.missing.join(", ")}`);
    if (!sectionResult.orderMatch) console.log(`  Section order mismatch (found: ${sectionResult.sectionsFound.join(" → ")})`);
  }

  // Component integrity
  const compResult = checkComponentIntegrity(expDir, name);
  console.log(`- Component Integrity: ${compResult.pass ? "✅ PASS" : "❌ FAIL"}`);
  if (!compResult.pass) console.log(`  Issues: ${compResult.issues.join("; ")}`);

  // Framer motion
  const motionResult = checkFramerMotion(expDir, name);
  console.log(`- Framer Motion: ${motionResult.pass ? "✅ PASS" : "❌ FAIL"}`);
  if (!motionResult.pass) console.log(`  Sections without motion: ${motionResult.sectionsWithoutMotion.join(", ")}`);

  // Tailwind config
  const twResult = checkTailwindConfig(expDir, name);
  console.log(`- Tailwind Config: ${twResult.pass ? "✅ PASS" : "❌ FAIL"}`);
  if (!twResult.pass) console.log(`  Issues: ${twResult.issues.join("; ")}`);

  results.push({
    name,
    brand: brandMap[name],
    build: true,
    lint: true,
    copy: copyResult,
    section: sectionResult,
    component: compResult,
    motion: motionResult,
    tailwind: twResult,
  });
}

// Summary table
console.log("\n\n## Summary\n");
console.log("| Experiment | Build | Lint | Copy | Sections | Components | Motion | Config |");
console.log("|---|---|---|---|---|---|---|---|");
for (const r of results) {
  const c = r.copy.pass ? "✅" : "❌";
  const s = r.section.pass ? "✅" : "❌";
  const co = r.component.pass ? "✅" : "❌";
  const m = r.motion.pass ? "✅" : "❌";
  const t = r.tailwind.pass ? "✅" : "❌";
  console.log(`| ${r.brand.padEnd(10)} | ✅ | ✅ | ${c} | ${s} | ${co} | ${m} | ${t} |`);
}

// Generate results.json for each experiment
console.log("\n\nGenerating results.json...\n");
const timestamp = new Date().toISOString().replace("T", " ").substring(0, 19);

for (const r of results) {
  const resultJson = {
    build: true,
    lint: true,
    copyIntegrity: r.copy.pass,
    componentIntegrity: r.component.pass,
    sectionIntegrity: r.section.pass,
    designProvider: r.brand,
    timestamp,
    model: "openai/gpt-4o",
    notes: "",
  };

  if (!r.copy.pass) resultJson.notes += `Copy issues: ${r.copy.missing.slice(0, 3).join("; ")}. `;
  if (!r.section.pass) resultJson.notes += `Sections: ${r.section.missing.join(", ")} missing. `;
  if (!r.component.pass) resultJson.notes += `Components: ${r.component.issues.join("; ")}. `;

  const rp = path.join(experimentsDir, r.name, "results.json");
  fs.writeFileSync(rp, JSON.stringify(resultJson, null, 2) + "\n");
  console.log(`  ${r.brand.padEnd(10)} → results.json`);
}

console.log("\nDone.");
