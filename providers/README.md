# Providers

Provider abstraction layer for the Design Fidelity Benchmark.

The benchmark consumes a normalized `DesignSpec` object. Each provider translates a different `DESIGN.md` format into this internal representation.

## Architecture

```
providers/
├── types.ts          # DesignSpec type + DesignProvider interface
├── index.ts          # Provider registry + resolveProvider()
├── getdesign/        # Handles Google's official DESIGN.md spec (YAML front matter)
└── custom/           # Handles the benchmark's custom markdown format
```

## How It Works

1. `loadDesignSpec(experimentPath)` reads the experiment's `DESIGN.md`.
2. `resolveProvider(content)` detects the format by inspecting the content.
3. The matched provider parses the content into a normalized `DesignSpec`.
4. The benchmark uses the `DesignSpec` for evaluation — format-agnostic.

## Adding a New Provider

1. Create `providers/<name>/index.ts`.
2. Export an object matching the `DesignProvider` interface.
3. Implement `detect()` to recognize your format.
4. Implement `parse()` to return a `DesignSpec`.
5. Import and register in `providers/index.ts`.

## DesignSpec

```typescript
interface DesignSpec {
  name: string;
  overview: string;
  colors: Record<string, ColorEntry>;
  typography: Record<string, TypographyEntry>;
  spacing: Record<string, SpacingEntry>;
  components: Record<string, ComponentStyle>;
  layout: Record<string, string>;
  motion: string[];
}
```

See `types.ts` for the full type definitions.
