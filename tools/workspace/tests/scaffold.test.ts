import { describe, it, expect } from "vitest";
import { scaffoldSkill } from "../src/scaffold/skill.js";
import { scaffoldDesignTemplate } from "../src/scaffold/design-template.js";
import { scaffoldCraftModule } from "../src/scaffold/craft-module.js";
import { scaffoldDesignSystem } from "../src/scaffold/design-system.js";
import { scaffoldPlugin } from "../src/scaffold/plugin.js";
import { scaffoldApp } from "../src/scaffold/app.js";
import { scaffoldPackage } from "../src/scaffold/package.js";

describe("scaffoldSkill", () => {
  it("generates SKILL.md with default options", async () => {
    const files = await scaffoldSkill("my-skill", {}, "en");
    expect(files).toHaveLength(1);
    expect(files[0]!.path).toBe("skills/my-skill/SKILL.md");
    const content = files[0]!.content;
    expect(content).toContain("name: my-skill");
    expect(content).toContain("mode: prototype");
    expect(content).toContain("surface: web");
    expect(content).toContain("platform: desktop");
    expect(content).toContain("requires: false");
  });

  it("generates SKILL.md with custom triggers and craft", async () => {
    const files = await scaffoldSkill("my-skill", {
      triggers: "hello,world",
      craft: "typographic-rhythm,pixel-discipline",
      "design-system": true,
      mode: "deck",
    }, "en");
    const content = files[0]!.content;
    expect(content).toContain("- hello");
    expect(content).toContain("- world");
    expect(content).toContain("typographic-rhythm");
    expect(content).toContain("pixel-discipline");
    expect(content).toContain("requires: true");
    expect(content).toContain("mode: deck");
  });
});

describe("scaffoldDesignTemplate", () => {
  it("generates SKILL.md with default options", async () => {
    const files = await scaffoldDesignTemplate("dashboard", {}, "en");
    expect(files).toHaveLength(1);
    expect(files[0]!.path).toBe("design-templates/dashboard/SKILL.md");
    expect(files[0]!.content).toContain("name: dashboard");
  });
});

describe("scaffoldCraftModule", () => {
  it("generates craft markdown file", async () => {
    const files = await scaffoldCraftModule("color", {}, "en");
    expect(files).toHaveLength(1);
    expect(files[0]!.path).toBe("craft/color.md");
    expect(files[0]!.content).toContain("# color");
  });
});

describe("scaffoldDesignSystem", () => {
  it("generates DESIGN.md, tokens.css, and components.html", async () => {
    const files = await scaffoldDesignSystem("my-brand", {}, "en");
    expect(files).toHaveLength(3);
    expect(files.map((f) => f.path)).toEqual([
      "design-systems/my-brand/DESIGN.md",
      "design-systems/my-brand/tokens.css",
      "design-systems/my-brand/components.html",
    ]);
    expect(files[0]!.content).toContain("# my-brand");
    expect(files[1]!.content).toContain("--color-bg");
    expect(files[2]!.content).toContain("my-brand");
  });
});

describe("scaffoldPlugin", () => {
  it("generates manifest and SKILL.md", async () => {
    const files = await scaffoldPlugin("my-plugin", {}, "en");
    expect(files).toHaveLength(2);
    expect(files[0]!.path).toBe("plugins/my-plugin/open-design.json");
    expect(files[1]!.path).toBe("plugins/my-plugin/SKILL.md");
    const manifest = JSON.parse(files[0]!.content);
    expect(manifest.name).toBe("my-plugin");
  });
});

describe("scaffoldApp", () => {
  it("generates package.json, tsconfig.json, and src/index.ts", async () => {
    const files = await scaffoldApp("my-app", {}, "en");
    expect(files).toHaveLength(3);
    expect(files[0]!.path).toBe("apps/my-app/package.json");
    const pkg = JSON.parse(files[0]!.content);
    expect(pkg.name).toBe("@open-design/my-app");
  });
});

describe("scaffoldPackage", () => {
  it("generates package.json, tsconfig, esbuild, and index.ts", async () => {
    const files = await scaffoldPackage("my-lib", {}, "en");
    expect(files).toHaveLength(4);
    const pkg = JSON.parse(files[0]!.content);
    expect(pkg.name).toBe("@open-design/my-lib");
    expect(pkg.main).toBe("./dist/index.mjs");
  });
});
