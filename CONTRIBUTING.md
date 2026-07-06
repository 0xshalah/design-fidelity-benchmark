# Contributing

Thanks for your interest in improving the Design Fidelity Benchmark.

## How to Contribute

### Report a Bug

Open an issue using the bug report template. Include:
- The command you ran
- The error output
- Your environment (OS, Node.js version)

### Request a Feature

Open an issue using the feature request template. Explain:
- What problem it solves
- How it would improve the benchmark
- Any alternative approaches

### Add a New Experiment

See `examples/add-new-experiment.md` for a step-by-step guide.

### Improve Documentation

Documentation improvements are always welcome. Fix typos, clarify steps, add missing examples.

### Fix a Bug or Add a Metric

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-change`)
3. Make your changes
4. Verify with `npm run benchmark` (builds + lints all experiments)
5. Run `npm run benchmark <experiment>` to confirm nothing broke
6. Update documentation if needed
7. Open a pull request

## Pull Request Guidelines

- One change per PR (bug fix, new experiment, new metric — not all three)
- Reference the related issue number
- Keep the scope focused — avoid unrelated refactoring
- Update the CHANGELOG.md if your change is user-facing
- Ensure CI passes (all experiments build and lint clean)

## Development Setup

```bash
# Clone
git clone https://github.com/0xshalah/design-fidelity-benchmark.git
cd design-fidelity-benchmark

# Install root dependencies
npm install

# Verify setup — run one experiment
npm run benchmark stripe
```

## Code Style

- TypeScript strict mode
- No `any` types
- Prefer `const` over `let`
- Use `async/await` over raw promises
- Follow existing patterns in neighboring files

## Questions

Check `docs/FAQ.md` first. If your question isn't answered there, open a discussion issue.
