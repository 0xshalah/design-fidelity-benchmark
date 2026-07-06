export interface ColorEntry {
  hex: string;
  usage: string;
}

export interface TypographyEntry {
  font: string;
  weight: number;
  size: string;
  lineHeight: string;
  letterSpacing?: string;
}

export interface SpacingEntry {
  value: string;
  usage: string;
}

export interface ComponentStyle {
  properties: Record<string, string>;
  variants?: Record<string, Record<string, string>>;
}

export interface DesignSpec {
  name: string;
  overview: string;
  colors: Record<string, ColorEntry>;
  typography: Record<string, TypographyEntry>;
  spacing: Record<string, SpacingEntry>;
  components: Record<string, ComponentStyle>;
  layout: Record<string, string>;
  motion: string[];
}

export interface DesignProvider {
  readonly name: string;
  detect(content: string): boolean;
  parse(content: string, experimentName: string): DesignSpec;
}
