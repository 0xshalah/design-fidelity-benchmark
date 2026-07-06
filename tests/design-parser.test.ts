import { describe, it, expect } from "vitest";
import { getDesignProvider } from "../providers/getdesign";
import { customProvider } from "../providers/custom";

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

describe("design-parser", () => {
  it("getDesignProvider.detect returns true for YAML front matter content", () => {
    expect(getDesignProvider.detect('---\ncolors:\n  primary: "#FF0000"\n---')).toBe(true);
  });

  it("getDesignProvider.detect returns false for non-YAML content", () => {
    expect(getDesignProvider.detect("not yaml")).toBe(false);
  });

  it("getDesignProvider.parse returns a well-formed spec for YAML content", () => {
    const spec = getDesignProvider.parse(YAML_CONTENT, "test-spec");

    expect(spec.name).toBe("test-spec");
    expect(spec).toHaveProperty("colors");
    expect(spec).toHaveProperty("typography");
  });

  it("customProvider.parse populates colors and typography from a markdown table", () => {
    const spec = customProvider.parse(MARKDOWN_TABLE_CONTENT, "test-spec");

    expect(Object.keys(spec.colors).length).toBeGreaterThan(0);
    expect(Object.keys(spec.typography).length).toBeGreaterThan(0);
    expect(spec.colors["primary"].hex).toBe("#FF0000");
    expect(spec.typography["heading"].font).toBe("Inter, sans-serif");
  });

  it("customProvider.detect returns true for markdown table content", () => {
    expect(customProvider.detect(MARKDOWN_TABLE_CONTENT)).toBe(true);
  });

  it("customProvider.detect returns false for YAML front matter content", () => {
    expect(customProvider.detect(YAML_CONTENT)).toBe(false);
  });
});
