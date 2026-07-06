# Scoring Protocol

How to evaluate a generated page against the reference design.

---

## When to Score

Score **immediately after** capturing the screenshot. Do not wait. Do not re-examine the reference multiple times across different days, as calibration drifts.

## Who Scores

Ideally, two independent raters score each experiment. Their scores are averaged. If only one rater is available, note this in `notes.md`.

Raters should be familiar with design principles but not emotionally invested in any particular brand or model.

## Setup

1. Open `reference.png` and `generated.png` side by side on a large monitor (≥ 27").
2. If using a smaller screen, alternate between the two images rather than stacking them.
3. Open `shared/EVALUATION.md` for the scoring rubric.
4. Open `experiments/<name>/results.json` for recording.

## Scoring Process (EVALUATION Rubric)

Score each of the 10 categories on a 1–10 scale.

### Score Reference

| Score | Meaning | Example |
|---|---|---|
| 1 | Completely wrong. No resemblance. | Font is serif when it should be sans-serif. |
| 3 | Major elements are wrong. | Background is light when it should be dark. |
| 5 | Passable but clearly different. | Colors are close but not exact. Spacing is off. |
| 7 | Good. Minor deviations only. | Typography is correct but leading is slightly tight. |
| 9 | Excellent. Nearly indistinguishable. | Only noticeable under pixel-level inspection. |
| 10 | Perfect match. | Could pass for the real site in a blind test. |

### Category Guidance

#### 1. Typography (1–10)
- Check font family via DevTools computed styles.
- Verify weights match (heading weight, body weight).
- Measure heading size vs body size ratio.
- Check line-height and letter-spacing values.

#### 2. Layout (1–10)
- Are sections in the correct order (COMPONENT_TREE.md)?
- Is content centered or left-aligned as specified?
- Is the max-width / container size correct?
- Do grid columns match the reference?

#### 3. Spacing (1–10)
- Measure section padding (top and bottom).
- Check gap between feature cards.
- Check card internal padding.
- Compare whitespace distribution overall.

#### 4. Color System (1–10)
- Use a color picker tool to sample 5 key colors from both screenshots.
- Compare primary, background, text, and accent colors.
- Check gradient stops if applicable.
- Verify contrast ratio of text on backgrounds.

#### 5. Visual Hierarchy (1–10)
- Does the headline draw the eye first?
- Are CTAs visually prominent?
- Is the reading flow natural (headline → subheadline → CTA)?
- Are less important elements visually de-emphasized?

#### 6. Components (1–10)
- Check button shape, size, color, hover state.
- Check card border-radius, shadow, padding.
- Check navigation link styling and active state.
- Check form element styling if present.

#### 7. Motion (1–10)
- Are scroll-triggered animations present?
- Do hover effects match the design spec?
- Are transitions smooth (no jank)?
- Are animation durations appropriate?

#### 8. Accessibility (1–10)
- Check color contrast (use DevTools or a contrast checker).
- Are headings semantic (`<h1>`, `<h2>`, etc.)?
- Do interactive elements have focus indicators?
- Are images missing alt text?

#### 9. Design Fidelity (1–10)
- This is the holistic score. Step back and look at the page as a whole.
- Does it feel like it belongs to the target brand?
- Would a user recognize the brand influence immediately?

#### 10. Overall (1–10)
- Automatically computed as the average of categories 1–9.
- Round to one decimal place.

## Recording

Write scores into `experiments/<name>/results.json`:

```json
{
  "experiment": "linear",
  "model": "gpt-4o",
  "timestamp": "2026-07-06T12:00:00Z",
  "rater": "rater-a",
  "scores": {
    "typography": 8,
    "layout": 9,
    "spacing": 7,
    "colorSystem": 9,
    "visualHierarchy": 8,
    "components": 8,
    "motion": 6,
    "accessibility": 7,
    "designFidelity": 8,
    "overall": 7.8
  },
  "notes": "Spacing slightly wider than reference. Motion minimal but acceptable."
}
```

If two raters are used, create two files: `results-rater-a.json` and `results-rater-b.json`, then compute the average into `results.json`.

## Calibration

Before scoring your first experiment, calibrate by scoring a known pair:

1. Open a reference screenshot and a **different brand's** generated screenshot.
2. Score it according to the rubric. You should give it low scores (1–3) since it's a different brand.
3. This establishes your baseline for what "different" looks like.

Then score the actual experiment pair. Your calibration should be tighter: scores between 5–10 are typical for genuine experiments.

## Common Scoring Mistakes

| Mistake | Correction |
|---|---|
| Scoring too high on early experiments | Be strict. A "7" means "good but has issues." |
| Scoring based on aesthetic preference | Score fidelity to the reference, not personal taste. |
| Forgetting to check hover/active states | These are part of the component score. |
| Ignoring accessibility | It's 10% of the score. Check contrast and semantics. |
| Letting one strong category inflate others | Each category is independent. Average them, don't intuit. |
