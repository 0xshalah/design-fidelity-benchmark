# Screenshot Standards

Consistent screenshot capture is essential for fair comparison across experiments. This document defines the exact methodology.

---

## Viewport Specification

| Parameter | Value |
|---|---|
| Width | 1440 px |
| Height | Full page (scrollable extent) |
| Device scale factor | 2× (retina) |
| Font rendering | System default (no explicit font-smoothing override) |
| Color profile | sRGB |

## Environment

| Parameter | Value |
|---|---|
| Browser | Chromium (Chrome 125+ or Edge 125+) |
| Mode | Headless (if automated) |
| OS | Any (screenshots should be OS-agnostic) |
| Extensions | None |
| DevTools | Closed |

## File Naming

```
experiments/<name>/screenshots/
├── reference.png          # Screenshot of the real brand's landing page
├── generated.png          # Screenshot of the AI-generated page
├── reference-{viewport}.png   # (Optional) Additional reference viewports
└── generated-{viewport}.png   # (Optional) Additional generated viewports
```

## Capture Protocol

### Reference Screenshot

1. Navigate to the target brand's actual landing page (e.g. `https://linear.app`).
2. Set viewport to 1440 px width via DevTools device toolbar.
3. Ensure the page is fully loaded (wait for fonts, images, and animations to settle).
4. Right-click any element → **Capture full-page screenshot**.
5. Save as `experiments/<name>/screenshots/reference.png`.

### Generated Screenshot

1. Run the generated Next.js project with `npm run dev`.
2. Navigate to `http://localhost:3000`.
3. set viewport to 1440 px width via DevTools.
4. Wait for the page to render completely (including animations).
5. Right-click any element → **Capture full-page screenshot**.
6. Save as `experiments/<name>/screenshots/generated.png`.

## Visual Comparison Setup

For manual scoring, arrange the two screenshots side by side:

```
┌─────────────────┐  ┌─────────────────┐
│   reference.png  │  │  generated.png   │
│   (real brand)   │  │  (AI output)     │
└─────────────────┘  └─────────────────┘
```

Use an image viewer that supports:
- Side-by-side display
- Toggle overlay
- Pixel-level zoom
- Color picker (for verifying hex values)

Recommended tools: Pixelmator Pro, Figma (side-by-side frames), or `diff` CLI tools.

## Automated Capture (Future)

Once `scripts/capture.ts` is implemented, the command will be:

```bash
npx tsx scripts/capture.ts \
  --url http://localhost:3000 \
  --output experiments/linear/screenshots/generated.png \
  --width 1440 \
  --full-page
```

## Quality Checks

After capturing, verify:

- [ ] Screenshot is **not** cropped — the full page height is captured
- [ ] No browser chrome (bookmarks bar, tabs, DevTools) is visible
- [ ] Fonts are rendered (no flash of unstyled text)
- [ ] Images are loaded (no broken image placeholders)
- [ ] Animations have completed (elements are in their final state)
- [ ] File format is PNG (not JPEG — avoid compression artifacts)
- [ ] File size is reasonable (200 KB – 5 MB for a full-page screenshot)
