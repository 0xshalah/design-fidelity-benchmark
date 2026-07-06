# Benchmark Rules

## Allowed Variables

| Variable     | Description                                       | Status     |
|--------------|---------------------------------------------------|------------|
| DESIGN.md    | Visual design specification for the target brand. | **Varies** |

## Frozen Variables

| Variable          | Description                                    | Status |
|-------------------|------------------------------------------------|--------|
| PRD              | Product requirements document.                 | Fixed  |
| Copywriting      | All headlines, body text, CTAs, and footer.    | Fixed  |
| Prompt           | Exact prompt string sent to the AI.            | Fixed  |
| Tech Stack       | Framework, styling, icons, fonts, tooling.     | Fixed  |
| Component Tree   | Hierarchy, section order, nesting, and IDs.    | Fixed  |
| Assets           | Logos, mockups, icons, and shared resources.   | Fixed  |

## Forbidden

- Changing the product definition
- Adding or removing sections from the component tree
- Switching the framework or tech stack
- Altering copywriting (wording, tone, structure)
- Adding extra features or UI not in the spec
- Removing required sections or components
- Introducing external UI libraries
- Using CSS modules, styled-components, or Emotion
