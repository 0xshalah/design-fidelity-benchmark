import type { DesignProvider, DesignSpec } from "../types";

interface Section {
  name: string;
  level: number;
  content: string;
  subsections: Section[];
}

function parseSections(markdown: string): Section[] {
  const lines = markdown.split("\n");
  const root: Section[] = [];
  const allSections: { index: number; section: Section }[] = [];

  for (let i = 0; i < lines.length; i++) {
    const headingMatch = lines[i].match(/^(#{1,6})\s+(.+)$/);
    if (!headingMatch) continue;

    const level = headingMatch[1].length;
    const name = headingMatch[2].trim();

    allSections.push({
      index: i,
      section: { name, level, content: "", subsections: [] },
    });
  }

  for (let i = 0; i < allSections.length; i++) {
    const { index, section } = allSections[i];
    const nextIndex =
      i + 1 < allSections.length ? allSections[i + 1].index : lines.length;
    section.content = lines.slice(index + 1, nextIndex).join("\n").trim();
  }

  const stack: { level: number; section: Section }[] = [];

  for (const { section } of allSections) {
    while (stack.length > 0 && stack[stack.length - 1].level >= section.level) {
      stack.pop();
    }

    if (stack.length > 0) {
      stack[stack.length - 1].section.subsections.push(section);
    } else {
      root.push(section);
    }

    stack.push({ level: section.level, section });
  }

  return root;
}

function extractTable(content: string): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  const lines = content.split("\n");
  let inTable = false;
  let headers: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      const cells = trimmed.split("|").filter(Boolean).map((c) => c.trim());

      if (!inTable) {
        headers = cells;
        inTable = true;
      } else if (cells.every((c) => /^[-:\s]+$/.test(c))) {
        continue;
      } else {
        const key = cells[0]?.toLowerCase().replace(/\s+/g, "_") || "";
        result[key] = cells;
      }
    } else {
      inTable = false;
    }
  }

  return result;
}

function extractBullets(content: string): Record<string, string> {
  const result: Record<string, string> = {};
  const lines = content.split("\n");

  for (const line of lines) {
    const trimmed = line.trim();
    const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/);
    if (bulletMatch) {
      const text = bulletMatch[1];
      const colonIdx = text.indexOf(":");
      if (colonIdx > 0) {
        const key = text.slice(0, colonIdx).trim().toLowerCase().replace(/\s+/g, "_");
        const val = text.slice(colonIdx + 1).trim();
        result[key] = val;
      } else {
        result[`item_${Object.keys(result).length}`] = text;
      }
    }
  }

  return result;
}

function findSection(sections: Section[], name: string): Section | undefined {
  for (const s of sections) {
    if (s.name.toLowerCase() === name.toLowerCase()) return s;
    for (const sub of s.subsections) {
      if (sub.name.toLowerCase() === name.toLowerCase()) return sub;
    }
    const found = findSection(s.subsections, name);
    if (found) return found;
  }
  return undefined;
}

function findSubsections(sections: Section[], parentName: string): Section[] {
  const parent = findSection(sections, parentName);
  if (!parent) return [];
  return parent.subsections.length > 0 ? parent.subsections : [parent];
}

function getSectionContent(sections: Section[], name: string): string {
  const section = findSection(sections, name);
  return section?.content || "";
}

export const customProvider: DesignProvider = {
  name: "custom",

  detect(content: string): boolean {
    return !content.startsWith("---\n") && !content.startsWith("---\r\n");
  },

  parse(content: string, experimentName: string): DesignSpec {
    const lines = content.split("\n");
    const sections = parseSections(content);
    const spec: DesignSpec = {
      name: experimentName,
      overview: "",
      colors: {},
      typography: {},
      spacing: {},
      components: {},
      layout: {},
      motion: [],
    };

    spec.overview = getSectionContent(sections, "Brand Overview");

    const colorSection = findSection(sections, "Color Palette");
    if (colorSection) {
      const table = extractTable(colorSection.content);
      for (const [, cells] of Object.entries(table)) {
        const token = (cells[0] || "").toLowerCase().replace(/\s+/g, "_");
        const hex = (cells[1] || "").replace(/`/g, "").trim();
        const usage = cells[2] || "";
        if (hex && /^#[0-9a-fA-F]{3,8}$/.test(hex)) {
          spec.colors[token] = { hex, usage };
        }
      }
    }

    const typographySection = findSection(sections, "Typography");
    if (typographySection) {
      const table = extractTable(typographySection.content);
      for (const [key, cells] of Object.entries(table)) {
        const element = (cells[0] || "").toLowerCase().replace(/\s+/g, "_");
        spec.typography[element] = {
          font: cells[1] || "",
          weight: parseInt(cells[2] || "400", 10),
          size: (cells[3] || "").replace(/\s*px$/, "").trim() + "px",
          lineHeight: cells[4] || "",
          letterSpacing: cells[5] || "",
        };
      }
    }

    const spacingSection = findSection(sections, "Spacing System");
    if (spacingSection) {
      const table = extractTable(spacingSection.content);
      for (const [, cells] of Object.entries(table)) {
        const token = (cells[0] || "").toLowerCase().replace(/\s+/g, "_");
        const value = cells[1] || "";
        const usage = cells[2] || "";
        spec.spacing[token] = { value, usage };
      }
    }

    const componentSection = findSection(sections, "Component Styling");
    if (componentSection) {
      for (const sub of componentSection.subsections) {
        const key = sub.name.toLowerCase();
        const bullets = extractBullets(sub.content);
        spec.components[key] = {
          properties: bullets,
        };
      }
    }

    const layoutSection = findSection(sections, "Layout Patterns");
    if (layoutSection) {
      for (const sub of layoutSection.subsections) {
        const lines = sub.content
          .split("\n")
          .map((l) => l.trim())
          .filter((l) => l.startsWith("-") || l.startsWith("*"))
          .map((l) => l.replace(/^[-*]\s+/, ""))
          .join("\n");
        spec.layout[sub.name.toLowerCase()] = lines;
      }
    }

    const motionSection = findSection(sections, "Motion Guidelines");
    if (motionSection) {
      spec.motion = motionSection.content
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l.startsWith("-") || l.startsWith("*"))
        .map((l) => l.replace(/^[-*]\s+/, ""));
    }

    return spec;
  },
};
