import type { DesignProvider, DesignSpec, ColorEntry, TypographyEntry, SpacingEntry } from "../types";

function parseYamlFrontMatter(content: string): { frontMatter: string; body: string } {
  const match = content.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) {
    return { frontMatter: "", body: content };
  }
  return { frontMatter: match[1].trim(), body: match[2].trim() };
}

function tokenizeYaml(yaml: string): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (!yaml) return result;

  const lines = yaml.split("\n");
  const stack: { indent: number; key: string; obj: Record<string, unknown> }[] = [];
  let current: Record<string, unknown> = result;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const indent = line.length - line.trimStart().length;
    const colonIdx = trimmed.indexOf(":");

    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    const value = trimmed.slice(colonIdx + 1).trim();

    while (stack.length > 0 && stack[stack.length - 1].indent >= indent) {
      stack.pop();
    }

    if (value === "" || value === "|" || value === ">") {
      const obj: Record<string, unknown> = {};
      if (stack.length > 0) {
        const parent = stack[stack.length - 1];
        parent.obj[parent.key] = obj;
      } else {
        result[key] = obj;
      }
      stack.push({ indent, key, obj });
      current = obj;
    } else {
      if (stack.length > 0) {
        stack[stack.length - 1].obj[stack[stack.length - 1].key] = value;
      }
      const parent = stack.length > 0 ? stack[stack.length - 1].obj : result;
      parent[key] = parseValue(value);
    }
  }

  return result;
}

function parseValue(value: string): unknown {
  if (value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1);
  }
  if (value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1);
  }
  if (value === "true") return true;
  if (value === "false") return false;
  if (/^\d+$/.test(value)) return parseInt(value, 10);
  if (/^\d+\.\d+$/.test(value)) return parseFloat(value);
  if (value.startsWith("{") && value.endsWith("}")) {
    return value;
  }
  return value;
}

function parseSections(content: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const headingRegex = /^##\s+(.+)$/gm;
  let lastMatch: RegExpExecArray | null = null;
  let match: RegExpExecArray | null;

  while ((match = headingRegex.exec(content)) !== null) {
    if (lastMatch) {
      const start = lastMatch.index;
      const end = match.index;
      sections[lastMatch[1].trim()] = content.slice(start, end).trim();
    }
    lastMatch = match;
  }

  if (lastMatch) {
    sections[lastMatch[1].trim()] = content.slice(lastMatch.index).trim();
  }

  return sections;
}

export const getDesignProvider: DesignProvider = {
  name: "getdesign",

  detect(content: string): boolean {
    return content.startsWith("---\n") || content.startsWith("---\r\n");
  },

  parse(content: string, experimentName: string): DesignSpec {
    const { frontMatter, body } = parseYamlFrontMatter(content);
    const tokens = tokenizeYaml(frontMatter);
    const sections = parseSections(body);

    const spec: DesignSpec = {
      name: experimentName,
      overview: sections["Overview"] || sections["Brand & Style"] || "",
      colors: {},
      typography: {},
      spacing: {},
      components: {},
      layout: {},
      motion: [],
    };

    const tokensColors = tokens["colors"] as Record<string, unknown> | undefined;
    if (tokensColors) {
      for (const [key, val] of Object.entries(tokensColors)) {
        spec.colors[key] = { hex: String(val), usage: "" };
      }
    }

    const tokensTypo = tokens["typography"] as Record<string, unknown> | undefined;
    if (tokensTypo) {
      for (const [key, val] of Object.entries(tokensTypo)) {
        if (typeof val === "object" && val !== null) {
          const t = val as Record<string, unknown>;
          spec.typography[key] = {
            font: String(t["fontFamily"] || ""),
            weight: Number(t["fontWeight"] || 400),
            size: String(t["fontSize"] || ""),
            lineHeight: String(t["lineHeight"] || ""),
            letterSpacing: String(t["letterSpacing"] || ""),
          };
        }
      }
    }

    const tokensSpacing = tokens["spacing"] as Record<string, unknown> | undefined;
    if (tokensSpacing) {
      for (const [key, val] of Object.entries(tokensSpacing)) {
        spec.spacing[key] = { value: String(val), usage: "" };
      }
    }

    const tokensRounded = tokens["rounded"] as Record<string, unknown> | undefined;
    if (tokensRounded) {
      for (const [key, val] of Object.entries(tokensRounded)) {
        if (!spec.spacing[`rounded-${key}`]) {
          spec.spacing[`rounded-${key}`] = { value: String(val), usage: `Border radius ${key}` };
        }
      }
    }

    const tokensComponents = tokens["components"] as Record<string, unknown> | undefined;
    if (tokensComponents) {
      for (const [compKey, compVal] of Object.entries(tokensComponents)) {
        if (typeof compVal === "object" && compVal !== null) {
          const props = compVal as Record<string, string>;
          const isVariant = compKey.includes("-hover") || compKey.includes("-active") || compKey.includes("-pressed");
          const baseKey = isVariant ? compKey.replace(/-(hover|active|pressed)$/, "") : compKey;

          if (!spec.components[baseKey]) {
            spec.components[baseKey] = { properties: {}, variants: {} };
          }

          if (isVariant) {
            const variantType = compKey.match(/-(hover|active|pressed)$/)?.[1] || "hover";
            if (!spec.components[baseKey].variants) {
              spec.components[baseKey].variants = {};
            }
            spec.components[baseKey].variants![variantType] = props;
          } else {
            spec.components[baseKey].properties = props;
          }
        }
      }
    }

    const colorSection = sections["Colors"];
    if (colorSection && Object.keys(spec.colors).length === 0) {
      const tableRegex = /\|\s*`[#a-fA-F0-9]+`/g;
      if (tableRegex.test(colorSection)) {
        const lines = colorSection.split("\n");
        for (const line of lines) {
          const parts = line.split("|").map((p) => p.trim());
          if (parts.length >= 3) {
            const token = parts[1];
            const hex = parts[2]?.replace(/`/g, "").trim();
            const usage = parts[3] || "";
            if (hex && /^#[0-9a-fA-F]{3,8}$/.test(hex)) {
              spec.colors[token.toLowerCase()] = { hex, usage };
            }
          }
        }
      }
    }

    return spec;
  },
};
