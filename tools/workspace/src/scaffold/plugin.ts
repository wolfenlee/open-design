import type { Locale } from "../i18n.js";

interface ScaffoldFile {
  path: string;
  content: string;
}

export async function scaffoldPlugin(
  name: string,
  _options: Record<string, unknown>,
  _locale: Locale,
): Promise<ScaffoldFile[]> {
  const manifest = JSON.stringify(
    {
      name,
      version: "1.0.0",
      description: `${name} plugin for Open Design`,
      entry: "SKILL.md",
      triggers: [name],
    },
    null,
    2,
  );

  const skillMd = `---
name: ${name}
description: ${name} plugin for Open Design.
triggers:
  - "${name}"
od:
  mode: prototype
  surface: web
  platform: desktop
  preview:
    type: html
    entry: index.html
  design_system:
    requires: false
---

## Overview

Describe what this plugin does and when it should be triggered.

## Inputs

- id: content
  label: Content to process / 要处理的内容

## Guidelines

1. Follow the design system tokens if available.
2. Ensure the output is a single self-contained HTML file.
3. Use semantic HTML and accessible markup.
`;

  return [
    { path: `plugins/${name}/open-design.json`, content: manifest + "\n" },
    { path: `plugins/${name}/SKILL.md`, content: skillMd },
  ];
}
