# Design Guide

## Benchmark Philosophy

This framework evaluates how faithfully AI code generation tools can reproduce a target visual design. By holding every input constant except the design specification, we isolate the single variable that matters: design fidelity.

## Role of DESIGN.md

`DESIGN.md` is the only document that changes between experiments. It describes a specific brand's visual language — color palette, typography scale, spacing system, component styling, layout patterns, and motion guidelines. The AI reads this file and applies its instructions to generate a landing page.

Each experiment targets a distinct, well-known design language (Linear, Stripe, Vercel, Apple, Raycast, Notion) so results are immediately recognizable and comparable.

## Why Only DESIGN.md Changes

Reproducible science demands controlled variables. If tech stack, copy, component tree, or prompt differ between runs, the output cannot be attributed to design alone. Locking everything except DESIGN.md means every visual difference in the output is a direct measure of how well the AI understood and executed that design language.

## Design Fidelity Objective

The goal is not to produce a "better" or "more beautiful" page — it is to produce a page that looks like the target brand's actual landing page. Fidelity is measured against the real-world reference, not against subjective taste.
