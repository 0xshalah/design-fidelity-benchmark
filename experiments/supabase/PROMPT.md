# Prompt

## Files Attached

The following files were attached as context to the AI:

- `shared/PRD.md` -- product requirements
- `shared/COPY.md` -- exact copy text
- `shared/TECH_STACK.md` -- technology stack
- `shared/COMPONENT_TREE.md` -- component hierarchy
- `experiments/supabase/DESIGN.md` -- brand-specific design specification

## Prompt Text

```
You are building a landing page for "Flowboard" -- a collaborative project workspace for small teams.

Read these files carefully before writing any code:

1. PRD.md -- Understand the product, audience, and brand voice.
2. COPY.md -- Use this exact copy. Do not change a single word.
3. TECH_STACK.md -- Use this exact tech stack. No deviations.
4. COMPONENT_TREE.md -- Implement this exact component hierarchy. Section order, nesting, and names must match.
5. DESIGN.md -- Apply this visual design. This is the only file that changes between benchmark runs.

Generate a complete Next.js 14 (App Router) project with TypeScript and Tailwind CSS that implements the landing page as specified in the files above.

Requirements:
- All copy must match COPY.md exactly.
- Every section from COMPONENT_TREE.md must be present in order.
- Styling must follow the design language in DESIGN.md as closely as possible.
- Use lucide-react for icons and framer-motion for animations.
- No external UI libraries. No CSS modules. Tailwind CSS only.
- The page must be a single scrollable viewport with anchor links for navigation.
- Each section in its own file under sections/. UI primitives under components/ui/.
- Export metadata from layout.tsx with title "Flowboard -- Plan less. Do more."

Do not add any extra sections, features, or content beyond what is specified.
Do not ask clarifying questions. Do not explain your approach. Generate the code.
```

## Delivery Note

The exact delivery mechanism (UI vs API, file concatenation vs individual attachment, whether a reference screenshot was included as image context) was not recorded. This is a documented limitation (see docs/KNOWN_LIMITATIONS.md).