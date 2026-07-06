import { readFile } from "fs/promises";
import { join } from "path";
import type { DesignProvider, DesignSpec } from "./types";
import { getDesignProvider } from "./getdesign";
import { customProvider } from "./custom";

const providers: DesignProvider[] = [getDesignProvider, customProvider];

export function resolveProvider(content: string): DesignProvider {
  for (const provider of providers) {
    if (provider.detect(content)) {
      return provider;
    }
  }
  return customProvider;
}

export async function loadDesignSpec(
  experimentPath: string,
  designFileName: string = "DESIGN.md"
): Promise<{ provider: string; spec: DesignSpec }> {
  const content = await readFile(join(experimentPath, designFileName), "utf-8");
  const experimentName = experimentPath.split(/[/\\]/).pop() || "unknown";

  const provider = resolveProvider(content);
  const spec = provider.parse(content, experimentName);

  return { provider: provider.name, spec };
}

export type { DesignProvider, DesignSpec } from "./types";
