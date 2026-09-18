export type Locale = "en" | "zh-CN";

const strings: Record<string, Record<Locale, string>> = {
  "scaffold.created": {
    en: "Created",
    "zh-CN": "已创建",
  },
  "scaffold.files": {
    en: "Files",
    "zh-CN": "文件",
  },
  "scaffold.skill.description": {
    en: "Create a new skill with SKILL.md frontmatter",
    "zh-CN": "创建新技能，包含 SKILL.md 元数据",
  },
  "scaffold.design-template.description": {
    en: "Create a new design template with SKILL.md",
    "zh-CN": "创建新设计模板，包含 SKILL.md",
  },
  "scaffold.craft-module.description": {
    en: "Create a new craft module",
    "zh-CN": "创建新的 craft 模块",
  },
  "scaffold.design-system.description": {
    en: "Create a new design system with DESIGN.md and tokens",
    "zh-CN": "创建新设计系统，包含 DESIGN.md 和 tokens",
  },
  "scaffold.plugin.description": {
    en: "Create a new plugin with manifest and SKILL.md",
    "zh-CN": "创建新插件，包含 manifest 和 SKILL.md",
  },
  "scaffold.app.description": {
    en: "Create a new app package",
    "zh-CN": "创建新的应用包",
  },
  "scaffold.package.description": {
    en: "Create a new shared package",
    "zh-CN": "创建新的共享包",
  },
  "dev.delegating": {
    en: "Delegating to tools-dev",
    "zh-CN": "委托给 tools-dev 执行",
  },
  "config.list.title": {
    en: "Configuration",
    "zh-CN": "配置",
  },
  "config.get.empty": {
    en: "Key not found",
    "zh-CN": "未找到该键",
  },
  "config.set.ok": {
    en: "Config updated",
    "zh-CN": "配置已更新",
  },
  "config.no.config": {
    en: "No configuration file found",
    "zh-CN": "未找到配置文件",
  },
};

export function t(key: string, locale: Locale = "en"): string {
  return strings[key]?.[locale] ?? strings[key]?.["en"] ?? key;
}

export function resolveLocale(flag?: string): Locale {
  if (flag === "zh-CN") return "zh-CN";
  if (flag === "en") return "en";
  const langEnv = process.env.LANG ?? "";
  if (langEnv.includes("zh_CN") || langEnv.includes("zh-CN")) return "zh-CN";
  return "en";
}
