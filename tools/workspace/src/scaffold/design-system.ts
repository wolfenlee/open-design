import type { Locale } from "../i18n.js";

interface ScaffoldFile {
  path: string;
  content: string;
}

export async function scaffoldDesignSystem(
  name: string,
  _options: Record<string, unknown>,
  _locale: Locale,
): Promise<ScaffoldFile[]> {
  const designMd = `# ${name}

## Theme

Describe the overall visual theme and personality of this design system.

## Color Palette

### Neutrals
- \`--color-bg\`: Background
- \`--color-surface\`: Surface / cards
- \`--color-text\`: Primary text
- \`--color-text-muted\`: Secondary text
- \`--color-border\`: Borders and dividers

### Accent
- \`--color-accent\`: Primary accent color

### Semantic
- \`--color-success\`: Success state
- \`--color-warning\`: Warning state
- \`--color-error\`: Error state

## Typography

### Font Stack
- Heading: \`system-ui, -apple-system, sans-serif\`
- Body: \`system-ui, -apple-system, sans-serif\`
- Mono: \`ui-monospace, "Cascadia Code", "Source Code Pro", monospace\`

### Scale
- \`--text-xs\`: 0.75rem
- \`--text-sm\`: 0.875rem
- \`--text-base\`: 1rem
- \`--text-lg\`: 1.125rem
- \`--text-xl\`: 1.25rem
- \`--text-2xl\`: 1.5rem
- \`--text-3xl\`: 2rem

## Spacing

- \`--space-1\`: 0.25rem
- \`--space-2\`: 0.5rem
- \`--space-3\`: 0.75rem
- \`--space-4\`: 1rem
- \`--space-6\`: 1.5rem
- \`--space-8\`: 2rem

## Components

Document reusable component patterns here.
`;

  const tokensCss = `:root {
  /* Neutrals */
  --color-bg: #ffffff;
  --color-surface: #f5f5f5;
  --color-text: #1a1a1a;
  --color-text-muted: #666666;
  --color-border: #e0e0e0;

  /* Accent */
  --color-accent: #0066ff;

  /* Semantic */
  --color-success: #00a854;
  --color-warning: #faad14;
  --color-error: #ff4d4f;

  /* Typography */
  --font-heading: system-ui, -apple-system, sans-serif;
  --font-body: system-ui, -apple-system, sans-serif;
  --font-mono: ui-monospace, "Cascadia Code", "Source Code Pro", monospace;

  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 2rem;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
}
`;

  const componentsHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name} — Components</title>
  <link rel="stylesheet" href="tokens.css" />
  <style>
    body { font-family: var(--font-body); color: var(--color-text); max-width: 800px; margin: 2rem auto; padding: 0 1rem; }
    h1 { font-family: var(--font-heading); }
    .swatch { display: inline-block; width: 48px; height: 48px; border-radius: 8px; margin: 4px; }
  </style>
</head>
<body>
  <h1>${name} Components</h1>
  <p>Add component examples here.</p>
</body>
</html>
`;

  return [
    { path: `design-systems/${name}/DESIGN.md`, content: designMd },
    { path: `design-systems/${name}/tokens.css`, content: tokensCss },
    { path: `design-systems/${name}/components.html`, content: componentsHtml },
  ];
}
