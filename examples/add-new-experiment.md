# How to Add a New Experiment

This guide walks through adding a new brand design language to the benchmark.

## Step 1: Create the Experiment Directory

```bash
# Replace "mybrand" with your brand name (lowercase, no spaces)
mkdir -p experiments/mybrand/app
mkdir -p experiments/mybrand/sections
mkdir -p experiments/mybrand/components/ui
mkdir -p experiments/mybrand/lib
mkdir -p experiments/mybrand/screenshots
mkdir -p experiments/mybrand/public
```

## Step 2: Copy the Standard Files

Copy from an existing experiment (e.g., stripe) to get the standard scaffolding:

```bash
# Copy config files (don't change these — they're standard)
cp experiments/stripe/package.json experiments/mybrand/
cp experiments/stripe/tsconfig.json experiments/mybrand/
cp experiments/stripe/next.config.mjs experiments/mybrand/
cp experiments/stripe/postcss.config.js experiments/mybrand/
cp experiments/stripe/.eslintrc.json experiments/mybrand/
cp experiments/stripe/tailwind.config.ts experiments/mybrand/

# Copy shared UI components (don't change these)
cp experiments/stripe/components/ui/* experiments/mybrand/components/ui/
cp experiments/stripe/lib/utils.ts experiments/mybrand/lib/

# Copy app scaffold
cp experiments/stripe/app/layout.tsx experiments/mybrand/app/
cp experiments/stripe/app/globals.css experiments/mybrand/app/
```

## Step 3: Write the Design Specification

Create `experiments/mybrand/DESIGN.md` with the brand's visual language:

**YAML frontmatter format** (for getdesign provider):

```yaml
---
name: MyBrand
colors:
  primary: "#FF0000"
  secondary: "#00FF00"
  background: "#FFFFFF"
typography:
  fontFamily: "Inter, sans-serif"
  headingSize: "48px"
spacing:
  sectionPadding: "96px"
---
```

**Markdown table format** (for custom provider):

```markdown
| Token | Value | Usage |
|---|---|---|
| Primary | #FF0000 | Primary buttons, links |
| Secondary | #00FF00 | Secondary elements |
```

## Step 4: Capture the Reference Screenshot

```bash
# Navigate to https://mybrand.example.com
# Set viewport to 1440px width via DevTools
# Capture full-page screenshot
# Save as experiments/mybrand/screenshots/reference.png
```

See `docs/SCREENSHOT_STANDARDS.md` for detailed capture instructions.

## Step 5: Generate the Experiment Code

Send the AI prompt (from `shared/PROMPT.md`) to a code generator with:
- All shared files
- Your `experiments/mybrand/DESIGN.md`
- Your `experiments/mybrand/screenshots/reference.png`

The AI will generate the project code. Place the output in `experiments/mybrand/app/page.tsx` and `experiments/mybrand/sections/`.

## Step 6: Record Metadata

Create `experiments/mybrand/MODEL.md`:

```markdown
# Model

Model: openai/gpt-4o  # Replace with the actual model you use
Date: 2026-07-06
Temperature: 0.7
Max tokens: 4096
```

Create `experiments/mybrand/PROMPT.md` with the exact prompt payload sent to the AI.

## Step 7: Run the Benchmark

```bash
npm run benchmark mybrand
```

## Step 8: Verify the Results

```bash
# Check build and lint passed
cat experiments/mybrand/results.json

# View the report
open results/mybrand/report.html

# Check the visual comparison (if reference.png exists)
open results/mybrand/visual-report.html
```

## Step 9: Update Documentation

If you want to contribute the experiment back:

1. Add your experiment to the table in `README.md`
2. Update the experiments list in `docs/OVERVIEW.md`
3. Open a pull request (see `CONTRIBUTING.md`)

## What Makes a Good Experiment?

- **Distinct visual language**: The brand should look noticeably different from existing experiments
- **Available reference URL**: You can navigate to the brand's landing page to capture reference.png
- **Complete DESIGN.md**: Include colors, typography, spacing, and any unique patterns
- **Clean generation**: The AI output should build and lint without errors
