import { describe, it, expect } from "vitest";
import { resolveProvider } from "../providers";
import { getDesignProvider } from "../providers/getdesign";
import { customProvider } from "../providers/custom";
import type { DesignSpec } from "../providers/types";

const YAML_CONTENT = `---
name: test-spec
colors:
  primary: "#FF0000"
  secondary: "#00FF00"
typography:
  heading:
    fontFamily: "Inter, sans-serif"
    fontSize: 48px
    fontWeight: 700
---
`;

const MARKDOWN_TABLE_CONTENT = `# Design Spec

## Color Palette

| Token | Hex | Usage |
| --- | --- | --- |
| primary | #FF0000 | Main brand |
| secondary | #00FF00 | Accent |

## Typography

| Element | Font | Weight | Size | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- |
| heading | Inter, sans-serif | 700 | 48px | 1.1 | -1px |
`;

describe("token-parser (provider system)", () => {
  it("resolveProvider returns getDesignProvider for YAML content", () => {
    expect(resolveProvider(YAML_CONTENT)).toBe(getDesignProvider);
  });

  it("resolveProvider returns customProvider for markdown table content", () => {
    expect(resolveProvider(MARKDOWN_TABLE_CONTENT)).toBe(customProvider);
  });

  it("parsed spec from markdown table content has correct color values", () => {
    const provider = resolveProvider(MARKDOWN_TABLE_CONTENT);
    const spec: DesignSpec = provider.parse(MARKDOWN_TABLE_CONTENT, "test-spec");

    expect(spec.colors["primary"].hex).toBe("#FF0000");
    expect(spec.colors["secondary"].hex).toBe("#00FF00");
  });

  it("parsed spec from markdown table content has correct typography values", () => {
    const provider = resolveProvider(MARKDOWN_TABLE_CONTENT);
    const spec: DesignSpec = provider.parse(MARKDOWN_TABLE_CONTENT, "test-spec");

    expect(spec.typography["heading"].font).toBe("Inter, sans-serif");
    expect(spec.typography["heading"].weight).toBe(700);
    expect(spec.typography["heading"].size).toBe("48px");
  });
});
