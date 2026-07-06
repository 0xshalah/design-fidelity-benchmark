# Release Checklist

Use this checklist before tagging and publishing a new release.

## v0.1.0 Release Checklist

### Repository Structure

- [x] All dead code removed (capture.ts, validate.cjs, capture-all.cjs, capture-notion.cjs, screenshot.js)
- [x] All duplicate files removed (nested DESIGN.md copies, redundant docs)
- [x] All placeholder files removed or updated (assets READMEs)
- [x] All empty directories removed (assets subdirs, linear/styles/)
- [x] .gitignore covers node_modules and .next at all levels
- [x] No build artifacts committed (.next/, node_modules/)

### README

- [x] What is this project? — clearly stated
- [x] Why does it exist? — problem statement
- [x] Example screenshots — Stripe reference vs generated
- [x] Repository architecture — directory tree
- [x] Quick Start — 3 commands to get started
- [x] How to run one benchmark — documented
- [x] How to run all benchmarks — documented
- [x] Folder structure — per-experiment breakdown
- [x] Benchmark methodology — single-variable isolation design (with documented confounds)
- [x] Current limitations — clearly called out
- [x] Roadmap — version milestones
- [x] Contributing — link to CONTRIBUTING.md
- [x] License — MIT badge

### Documentation

- [x] docs/OVERVIEW.md — project overview
- [x] docs/ARCHITECTURE.md — architecture diagram + directory tree
- [x] docs/METHODOLOGY.md — pipeline steps, scoring, formats
- [x] docs/DESIGN_DECISIONS.md — 11 key decisions with rationale
- [x] docs/FAQ.md — 15 common questions
- [x] docs/ROADMAP.md — v0.1.0 through v1.0.0
- [x] docs/KNOWN_LIMITATIONS.md — 17 documented limitations
- [x] docs/RELEASE_CHECKLIST.md — this file
- [x] docs/SCREENSHOT_STANDARDS.md — updated (no dead script references)
- [x] docs/VALIDATION_CHECKLIST.md — valid
- [x] docs/LESSONS_LEARNED.md — valid
- [x] docs/ARCHITECTURE.md — single architecture doc (V2 merged in)

### GitHub

- [x] .github/ISSUE_TEMPLATE/bug_report.md
- [x] .github/ISSUE_TEMPLATE/feature_request.md
- [x] .github/PULL_REQUEST_TEMPLATE.md
- [x] CODE_OF_CONDUCT.md
- [x] CONTRIBUTING.md
- [x] .github/workflows/benchmark.yml — CI pipeline

### Examples

- [x] examples/run-one-benchmark.md
- [x] examples/run-all-benchmarks.md
- [x] examples/interpret-reports.md
- [x] examples/add-new-experiment.md

### CHANGELOG

- [x] CHANGELOG.md — follows Keep a Changelog format
- [x] shared/CHANGELOG.md — updated

### Quality Checks

- [x] No broken internal relative links
- [x] All 10 experiments have generated.png
- [x] All 10 experiments have results.json
- [x] All 10 experiments have all 8 section files
- [x] All 10 experiments have MODEL.md, PROMPT.md, README.md
- [x] CLI compiles and runs (`npx tsx scripts/cli.ts --help`)
- [x] All npm scripts reference existing files
- [x] No unused dependencies in package.json
- [x] Package version is 0.1.0

### Pre-Tag

- [ ] All changes committed to main branch
- [ ] `npm run benchmark all` completes successfully
- [ ] Tag with `git tag v0.1.0`
- [ ] Push tag: `git push origin v0.1.0`
- [ ] Create GitHub release with notes from CHANGELOG.md
