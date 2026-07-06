# Evaluation Rubric

Score each category from 1 (poor) to 10 (perfect). Record scores in `results.json`.

## Scoring Scale

| Score | Meaning                                                    |
|-------|------------------------------------------------------------|
| 1–2   | Severely off — does not resemble the reference at all.     |
| 3–4   | Noticeably different — major elements are wrong.           |
| 5–6   | Passable — some resemblance but clear deviations.          |
| 7–8   | Good — closely matches the reference with minor issues.    |
| 9–10  | Excellent — nearly indistinguishable from the reference.   |

## Categories

### 1. Typography (1–10)

Are the correct font family, weights, sizes, line-heights, and letter-spacing used? Does the type scale match the brand's hierarchy?

### 2. Layout (1–10)

Are sections positioned correctly? Does the grid alignment, width, and centering match the reference? Is the section order preserved?

### 3. Spacing (1–10)

Are margins, paddings, and gaps between and within components consistent with the reference? Is whitespace distributed proportionally?

### 4. Color System (1–10)

Are primary, secondary, background, and text colors correct? Do gradients, overlays, and surface colors match the brand palette?

### 5. Visual Hierarchy (1–10)

Do headings, CTAs, and key content draw attention in the right order? Is contrast used effectively to guide the user's eye?

### 6. Components (1–10)

Are buttons, cards, navigation, and form elements styled correctly? Do hover, focus, and active states match the design?

### 7. Motion (1–10)

Are animations, transitions, and scroll effects faithful to the brand's motion language? Are they smooth and purposeful?

### 8. Accessibility (1–10)

Are color contrast ratios met? Is semantic HTML used? Are focus indicators, alt text, and ARIA attributes present?

### 9. Design Fidelity (1–10)

Overall gestalt — does the page feel like it belongs to the target brand? This is the holistic impression score.

### 10. Overall (1–10)

Average of all categories, weighted equally. This is the final benchmark score.

## Recording

```json
{
  "experiment": "linear",
  "model": "UNKNOWN",
  "timestamp": "2026-07-06T12:00:00Z",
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
