import { findWorkspaceRoot } from "../config.js";
import { assertTargetEmpty, writeFiles } from "../fs-utils.js";
import { resolveLocale, t } from "../i18n.js";
import { validateScaffoldType, validateSlug } from "../validate.js";
import { scaffoldSkill } from "./skill.js";
import { scaffoldDesignTemplate } from "./design-template.js";
import { scaffoldCraftModule } from "./craft-module.js";
import { scaffoldDesignSystem } from "./design-system.js";
import { scaffoldPlugin } from "./plugin.js";
import { scaffoldApp } from "./app.js";
import { scaffoldPackage } from "./package.js";

interface ScaffoldFile {
  path: string;
  content: string;
}

type ScaffoldFn = (
  name: string,
  options: Record<string, unknown>,
  locale: "en" | "zh-CN",
) => Promise<ScaffoldFile[]>;

const scaffolds: Record<string, ScaffoldFn> = {
  skill: scaffoldSkill,
  "design-template": scaffoldDesignTemplate,
  "craft-module": scaffoldCraftModule,
  "design-system": scaffoldDesignSystem,
  plugin: scaffoldPlugin,
  app: scaffoldApp,
  package: scaffoldPackage,
};

export async function runScaffold(
  type: string,
  name: string,
  options: Record<string, unknown>,
): Promise<void> {
  validateScaffoldType(type);
  validateSlug(name);

  const rootDir = findWorkspaceRoot();
  const locale = resolveLocale(options.lang as string | undefined);
  const force = options.force === true;

  const targetDir = getTargetDir(rootDir, type, name);
  assertTargetEmpty(targetDir, force);

  const fn = scaffolds[type];
  const files = await fn(name, options, locale);
  const written = writeFiles(rootDir, files);

  process.stdout.write(`${t("scaffold.created", locale)}: ${type}/${name}\n`);
  process.stdout.write(`${t("scaffold.files", locale)}:\n`);
  for (const f of written) {
    process.stdout.write(`  - ${f}\n`);
  }
}

function getTargetDir(rootDir: string, type: string, name: string): string {
  const map: Record<string, string> = {
    skill: "skills",
    "design-template": "design-templates",
    "craft-module": "craft",
    "design-system": "design-systems",
    plugin: "plugins",
    app: "apps",
    package: "packages",
  };
  const base = map[type] ?? type;
  return `${rootDir}/${base}/${name}`;
}
