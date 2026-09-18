import type { Locale } from "../i18n.js";

interface ScaffoldFile {
  path: string;
  content: string;
}

export async function scaffoldDesignTemplate(
  name: string,
  options: Record<string, unknown>,
  _locale: Locale,
): Promise<ScaffoldFile[]> {
  const mode = (options.mode as string) ?? "prototype";
  const platform = (options.platform as string) ?? "desktop";
  const scenario = (options.scenario as string) ?? "marketing";
  const triggersRaw = options.triggers as string | undefined;
  const designSystemRequires = options["design-system"] !== false;

  const triggers = triggersRaw
    ? triggersRaw.split(",").map((s) => s.trim())
    : [name];

  const od: Record<string, unknown> = {
    mode,
    platform,
    scenario,
    preview: { type: "html", entry: "index.html" },
    design_system: { requires: designSystemRequires },
  };

  const frontmatter = buildYamlFrontmatter({
    name,
    description: `${name} design template — a ${mode} in the ${name} design system.`,
    triggers,
    od,
  });

  const body = `## Inputs

- id: content
  label: Content to render / 要渲染的内容

## Guidelines

1. Follow the design system tokens if available.
2. Ensure the output is a single self-contained HTML file.
3. Use semantic HTML and accessible markup.
`;

  return [
    {
      path: `design-templates/${name}/SKILL.md`,
      content: `${frontmatter}\n${body}`,
    },
  ];
}

function buildYamlFrontmatter(data: Record<string, unknown>): string {
  const lines = ["---"];
  for (const [key, value] of Object.entries(data)) {
    lines.push(...serializeYamlKey(key, value, 0));
  }
  lines.push("---");
  return lines.join("\n");
}

function serializeYamlKey(key: string, value: unknown, indent: number): string[] {
  const prefix = "  ".repeat(indent);
  if (value == null) return [];
  if (typeof value === "string") return [`${prefix}${key}: ${value}`];
  if (typeof value === "number" || typeof value === "boolean") {
    return [`${prefix}${key}: ${value}`];
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return [`${prefix}${key}: []`];
    const items = value.map(
      (item) =>
        `${prefix}  - ${
          typeof item === "string" && item.includes(":") ? `"${item}"` : String(item)
        }`,
    );
    return [`${prefix}${key}:`, ...items];
  }
  if (typeof value === "object") {
    const nested = Object.entries(value as Record<string, unknown>);
    if (nested.length === 0) return [`${prefix}${key}: {}`];
    const items = nested.flatMap(([k, v]) => serializeYamlKey(k, v, indent + 1));
    return [`${prefix}${key}:`, ...items];
  }
  return [];
}
