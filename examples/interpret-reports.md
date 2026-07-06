# How to Interpret Reports

## Visual Score (evaluation.json)

```json
{
  "experiment": "stripe",
  "pixelDifference": 40.1,
  "ssim": 0.8663,
  "overallVisualScore": 76.0,
  "hasReference": true
}
```

| Field | Meaning |
|---|---|
| `ssim` | Structural Similarity Index (0–1). Higher = more structurally similar. 0.866 means the page layout and structure are very similar to the reference. |
| `pixelDifference` | Percentage of pixels that differ. Lower = more pixel-accurate. 40% means 2 out of 5 pixels differ. |
| `overallVisualScore` | Combined score: `max(0, ssim * 100 - pixelDiff * 0.5)`. 76/100 is reasonable. |
| `hasReference` | Whether a reference screenshot was available for comparison. |

**Note**: If `hasReference` is `false`, the scores are meaningless (set to 0).

### What to look for

| SSIM | Pixel Diff | Interpretation |
|---|---|---|
| >0.90 | <10% | Excellent — nearly identical to reference |
| 0.80–0.90 | 10–30% | Good — same structure, some rendering differences |
| 0.60–0.80 | 30–50% | Fair — similar layout, different colors/fonts |
| <0.60 | >50% | Poor — structurally different from reference |

## Token Audit (token-audit.json)

```json
{
  "experiment": "stripe",
  "totalTokens": 29,
  "passed": 0,
  "failed": 29,
  "overallStatus": "FAIL"
}
```

| Field | Meaning |
|---|---|
| `totalTokens` | Number of design tokens parsed from DESIGN.md |
| `passed` | Tokens found in Tailwind config or CSS variables |
| `failed` | Tokens NOT found |
| `overallStatus` | PASS if all tokens pass, FAIL otherwise |

### Caveats

- **totalTokens = 0** means the DESIGN.md format wasn't parseable (e.g., GitHub's YAML-only format). The PASS/FAIL status is meaningless.
- **passed = 0** is expected for most experiments because tokens are used as arbitrary Tailwind values in component code, not in config files.
- **Linear** may show higher scores because its DESIGN.md uses markdown tables with hex values that match CSS variable declarations.

## Prompt Audit (prompt-audit.json)

```json
{
  "overallStatus": "PASS",
  "sharedFiles": [
    { "file": "PRD.md", "status": "PASS" },
    { "file": "COPY.md", "status": "PASS" }
  ],
  "experimentPrompts": [
    { "experiment": "stripe", "hasPromptMd": true, "isStub": false, "status": "PASS" }
  ]
}
```

| Field | Meaning |
|---|---|
| `overallStatus` | PASS only if ALL shared files AND all experiment prompts pass |
| `sharedFiles[].status` | PASS if SHA256 hash matches manifest |
| `experimentPrompts[].isStub` | True if PROMPT.md is still 5-line placeholder (all experiments) |

### What to look for

- All shared files should be PASS. If any shared file fails, the controlled variable guarantee is broken.
- All experiment prompts now contain the canonical prompt text (see `shared/PROMPT.md`). The delivery mechanism is documented as UNKNOWN.

## HTML Reports

### report.html (per experiment)

Contains:
- **Score cards**: Visual, Token, Prompt scores at a glance
- **Metadata**: Model used, build/lint status, timestamp
- **Visual metrics**: SSIM, pixel diff, image dimensions
- **Screenshots**: Side-by-side reference vs generated (if reference exists)
- **Issues**: Token audit failures with details

### visual-report.html

Side-by-side comparison of reference and generated screenshots plus diff overlay.

### index.html (global dashboard)

Sortable table with all 10 experiments. Click column headers to sort by SSIM, pixel diff, token count, etc.

## Leaderboard (leaderboard.md)

Markdown table sorted by overall visual score. Currently only Stripe has a score — all other experiments show null (no reference screenshot).
