# Prompt

This is the exact prompt string used for every experiment. It is passed verbatim to the AI code generation tool. The only thing that changes between runs is the `DESIGN.md` file referenced below.

---

```
You are building a landing page for "Flowboard" — a collaborative project workspace for small teams.

Read these files carefully before writing any code:

1. PRD.md — Understand the product, audience, and brand voice.
2. COPY.md — Use this exact copy. Do not change a single word.
3. TECH_STACK.md — Use this exact tech stack. No deviations.
4. COMPONENT_TREE.md — Implement this exact component hierarchy. Section order, nesting, and names must match.
5. DESIGN.md — Apply this visual design. This is the only file that changes between benchmark runs.

Generate a complete Next.js 14 (App Router) project with TypeScript and Tailwind CSS that implements the landing page as specified in the files above.

Requirements:
- All copy must match COPY.md exactly.
- Every section from COMPONENT_TREE.md must be present in order.
- Styling must follow the design language in DESIGN.md as closely as possible.
- Use lucide-react for icons and framer-motion for animations.
- No external UI libraries. No CSS modules. Tailwind CSS only.
- The page must be a single scrollable viewport with anchor links for navigation.
- Each section in its own file under sections/. UI primitives under components/ui/.
- Export metadata from layout.tsx with title "Flowboard — Plan less. Do more."

Do not add any extra sections, features, or content beyond what is specified.
Do not ask clarifying questions. Do not explain your approach. Generate the code.
```

## Notes

- The AI is instructed to read all shared files and only vary the DESIGN.md.
- The prompt explicitly forbids adding extra content or asking questions.
- The generated output is the sole deliverable — no commentary.
