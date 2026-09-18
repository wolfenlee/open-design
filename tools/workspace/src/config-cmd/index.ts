import { validateConfigAction } from "../validate.js";
import { findWorkspaceRoot, loadConfig, saveConfig } from "../config.js";
import { resolveLocale, t } from "../i18n.js";

export async function runConfig(
  action: string,
  key: string | undefined,
  value: string | undefined,
  options: Record<string, unknown>,
): Promise<void> {
  validateConfigAction(action);

  const rootDir = findWorkspaceRoot();
  const global = options.global === true;
  const json = options.json === true;
  const locale = resolveLocale(options.lang as string | undefined);

  switch (action) {
    case "list":
      await configList(rootDir, global, json, locale);
      break;
    case "get":
      configGet(rootDir, global, key, json, locale);
      break;
    case "set":
      configSet(rootDir, global, key, value, locale);
      break;
    case "env":
      configEnv(json);
      break;
  }
}

function configList(
  rootDir: string,
  global: boolean,
  json: boolean,
  locale: "en" | "zh-CN",
): void {
  const config = loadConfig(rootDir, global);
  const entries = Object.entries(config);

  if (entries.length === 0) {
    process.stdout.write(`${t("config.no.config", locale)}\n`);
    return;
  }

  if (json) {
    process.stdout.write(`${JSON.stringify(config, null, 2)}\n`);
    return;
  }

  process.stdout.write(`${t("config.list.title", locale)}:\n`);
  for (const [k, v] of entries) {
    process.stdout.write(`  ${k} = ${String(v)}\n`);
  }
}

function configGet(
  rootDir: string,
  global: boolean,
  key: string | undefined,
  json: boolean,
  locale: "en" | "zh-CN",
): void {
  if (!key) throw new Error("Key is required for 'config get'. Usage: tools-workspace config get <key>");

  const config = loadConfig(rootDir, global);
  const value = config[key];

  if (value === undefined) {
    process.stderr.write(`${t("config.get.empty", locale)}: ${key}\n`);
    process.exit(1);
  }

  if (json) {
    process.stdout.write(`${JSON.stringify({ [key]: value }, null, 2)}\n`);
  } else {
    process.stdout.write(`${String(value)}\n`);
  }
}

function configSet(
  rootDir: string,
  global: boolean,
  key: string | undefined,
  value: string | undefined,
  locale: "en" | "zh-CN",
): void {
  if (!key) throw new Error("Key is required for 'config set'. Usage: tools-workspace config set <key> <value>");
  if (value === undefined) throw new Error("Value is required for 'config set'. Usage: tools-workspace config set <key> <value>");

  const config = loadConfig(rootDir, global);

  if (value === "null" || value === "undefined") {
    delete config[key];
  } else if (value === "true") {
    config[key] = true;
  } else if (value === "false") {
    config[key] = false;
  } else if (/^-?\d+(\.\d+)?$/.test(value)) {
    config[key] = Number(value);
  } else {
    config[key] = value;
  }

  saveConfig(rootDir, config, global);
  process.stdout.write(`${t("config.set.ok", locale)}: ${key} = ${String(config[key])}\n`);
}

function configEnv(json: boolean): void {
  const envVars: Record<string, string | undefined> = {
    OD_DATA_DIR: process.env.OD_DATA_DIR,
    OD_MEDIA_CONFIG_DIR: process.env.OD_MEDIA_CONFIG_DIR,
    OD_PORT: process.env.OD_PORT,
    OD_WEB_PORT: process.env.OD_WEB_PORT,
    NODE_VERSION: process.version,
  };

  if (json) {
    process.stdout.write(`${JSON.stringify(envVars, null, 2)}\n`);
    return;
  }

  for (const [k, v] of Object.entries(envVars)) {
    process.stdout.write(`  ${k} = ${v ?? "(not set)"}\n`);
  }
}
