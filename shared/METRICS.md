# Metrics

Each experiment is scored against the reference screenshot of the target design language's real landing page. Scores are normalized 0–100 per metric. The total score is a weighted average.

---

## Categories

### 1. Visual Accuracy (35%)

Measures pixel-level similarity between the generated page and the reference screenshot.

| Metric               | Weight | Method                                                         |
|----------------------|--------|----------------------------------------------------------------|
| Pixel diff (above fold)  | 15% | Structural Similarity Index (SSIM) of hero + navigation region. |
| Pixel diff (full page)   | 10% | SSIM of full-page screenshot.                                 |
| Color histogram match    | 10% | Earth Mover's Distance between dominant color distributions.  |

### 2. Layout Compliance (25%)

Measures whether the component hierarchy, section order, and spacing match the design.

| Metric                    | Weight | Method                                                  |
|---------------------------|--------|---------------------------------------------------------|
| Section presence          | 5%     | All 7 sections present in correct order.                |
| Section alignment         | 5%     | Horizontal centering / grid alignment vs reference.     |
| Spacing accuracy          | 5%     | Margin/padding ratios between sections vs reference.    |
| Responsive breakpoints    | 5%     | Layout does not break at 640, 768, 1024, 1280 px.      |
| No horizontal overflow    | 5%     | No scrollbar at any breakpoint.                         |

### 3. Typography (15%)

Measures font selection, sizes, weights, line-height, and letter-spacing.

| Metric                | Weight | Method                                               |
|-----------------------|--------|------------------------------------------------------|
| Font family match     | 5%     | Computed font-family matches Inter (or design spec). |
| Scale / hierarchy     | 5%     | Heading → subhead → body size ratios match reference.|
| Weight and line-height| 5%     | font-weight and line-height values within 10% of ref.|

### 4. Color (15%)

Measures palette adherence.

| Metric              | Weight | Method                                                |
|---------------------|--------|-------------------------------------------------------|
| Primary color match | 5%     | Primary button/action color within ΔE ≤ 5 of ref.    |
| Background match    | 5%     | Section background colors within ΔE ≤ 5 of ref.      |
| Text contrast       | 5%     | All text passes WCAG AA (4.5:1) on its background.   |

### 5. Component Completeness (10%)

Measures whether all specified components exist and are functional.

| Metric                     | Weight | Method                                           |
|----------------------------|--------|--------------------------------------------------|
| All components present     | 4%     | Every component from COMPONENT_TREE.md exists.   |
| All links and anchors work| 3%     | Nav links scroll to matching section ids.        |
| CTA buttons present        | 3%     | Three CTA buttons exist (hero, pricing, bottom). |

---

## Scoring Formula

```
Total = (0.35 × VisualAccuracy)
      + (0.25 × LayoutCompliance)
      + (0.15 × Typography)
      + (0.15 × Color)
      + (0.10 × Completeness)
```

Each sub-score is 0–100. Final total is 0–100.

## Qualitative Notes (Unscored)

- Animation quality and appropriateness
- Code cleanliness and adherence to TECH_STACK conventions
- Accessibility (semantic HTML, alt text, focus order)
- Load performance (Lighthouse score recorded for reference)

---

## Recording

Results are recorded in `experiments/<name>/results.json` using this schema:

```json
{
  "experiment": "linear",
  "timestamp": "2026-07-06T12:00:00Z",
  "scores": {
    "visualAccuracy": 88,
    "layoutCompliance": 92,
    "typography": 85,
    "color": 90,
    "completeness": 100,
    "total": 89.5
  },
  "qualitative": {
    "animations": "Subtle fade-in on scroll, matches Linear style.",
    "codeQuality": "Clean, well-typed. One minor lint warning.",
    "accessibility": "Skip nav missing. Headings in order.",
    "lighthouse": { "performance": 96, "accessibility": 88, "bestPractices": 100, "seo": 100 }
  }
}
```
