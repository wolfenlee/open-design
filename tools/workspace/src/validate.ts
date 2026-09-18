const SLUG_PATTERN = /^[a-z][a-z0-9-]*[a-z0-9]$/;

const SCAFFOLD_TYPES = new Set([
  "skill",
  "design-template",
  "craft-module",
  "design-system",
  "plugin",
  "app",
  "package",
]);

export function validateSlug(name: string): void {
  if (!SLUG_PATTERN.test(name)) {
    throw new Error(
      `Invalid slug "${name}". Use lowercase letters, digits, and hyphens. ` +
        `Must start with a letter and end with a letter or digit.`,
    );
  }
}

export function validateScaffoldType(type: string): void {
  if (!SCAFFOLD_TYPES.has(type)) {
    throw new Error(
      `Unknown scaffold type "${type}". Valid types: ${[...SCAFFOLD_TYPES].join(", ")}`,
    );
  }
}

export function validateDevAction(action: string): void {
  const valid = new Set(["start", "stop", "restart", "status", "logs", "run", "check", "inspect"]);
  if (!valid.has(action)) {
    throw new Error(`Unknown dev action "${action}". Valid actions: ${[...valid].join(", ")}`);
  }
}

export function validateConfigAction(action: string): void {
  const valid = new Set(["list", "get", "set", "env"]);
  if (!valid.has(action)) {
    throw new Error(`Unknown config action "${action}". Valid actions: ${[...valid].join(", ")}`);
  }
}
