# GitHub Experiment — Notes

## Implementation
- Primer design system faithfully reproduced
- Blue primary (#0969DA)
- White canvas (#FFFFFF) with soft gray bands (#F6F8FA)
- 6px default border-radius
- System font stack with Inter fallback
- All 8 sections per component tree

## Key Design Choices
- GitHub's signature gray card backgrounds on alternate sections
- 1px hairline borders (#D0D7DE) matching Primer's border system
- Success green (#1A7F37) and danger red (#CF222E) available for badges
- Subtle shadows (0 1px 0 rgba...) matching Primer's elevation system
- Functional, developer-friendly aesthetic
- 6px radius on buttons and cards

## Fidelity Notes
- Font: Inter with full system font stack fallback — matches Primer spec
- Button styles follow GitHub's filled/outlined patterns
- Missing GitHub's octicon icon system (using lucide-react as substitute)
- Card borders closely match Primer's border-color variable
- High contrast ratios maintained

## Build
- ✅ Build passes
- ✅ Lint clean
- ✅ Screenshot captured
