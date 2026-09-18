import type { Locale } from "../i18n.js";

interface ScaffoldFile {
  path: string;
  content: string;
}

export async function scaffoldCraftModule(
  name: string,
  _options: Record<string, unknown>,
  _locale: Locale,
): Promise<ScaffoldFile[]> {
  const content = `# ${name}

This craft module provides universal ${name} rules that apply across all projects
when opted in via \`od.craft.requires\`.

## Rules

1. Define the core constraint or principle.
2. Provide measurable thresholds where applicable.
3. Include both light and dark theme guidance if relevant.

## Application

When a skill or design template opts into this craft module:

- The agent MUST follow all rules listed above.
- Violations should be flagged in the output review.
- Overrides require an explicit comment in the generated artifact.
`;

  return [
    {
      path: `craft/${name}.md`,
      content,
    },
  ];
}
