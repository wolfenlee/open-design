import { describe, it, expect } from "vitest";
import { validateSlug, validateScaffoldType, validateDevAction, validateConfigAction } from "../src/validate.js";

describe("validateSlug", () => {
  it("accepts valid slugs", () => {
    expect(() => validateSlug("my-skill")).not.toThrow();
    expect(() => validateSlug("abc")).not.toThrow();
    expect(() => validateSlug("a1b2")).not.toThrow();
    expect(() => validateSlug("my-long-skill-name")).not.toThrow();
  });

  it("rejects invalid slugs", () => {
    expect(() => validateSlug("My-Skill")).toThrow(/Invalid slug/);
    expect(() => validateSlug("1abc")).toThrow(/Invalid slug/);
    expect(() => validateSlug("abc_def")).toThrow(/Invalid slug/);
    expect(() => validateSlug("")).toThrow(/Invalid slug/);
    expect(() => validateSlug("abc-")).toThrow(/Invalid slug/);
  });
});

describe("validateScaffoldType", () => {
  it("accepts valid scaffold types", () => {
    const types = ["skill", "design-template", "craft-module", "design-system", "plugin", "app", "package"];
    for (const type of types) {
      expect(() => validateScaffoldType(type)).not.toThrow();
    }
  });

  it("rejects invalid scaffold types", () => {
    expect(() => validateScaffoldType("foo")).toThrow(/Unknown scaffold type/);
    expect(() => validateScaffoldType("skills")).toThrow(/Unknown scaffold type/);
  });
});

describe("validateDevAction", () => {
  it("accepts valid dev actions", () => {
    const actions = ["start", "stop", "restart", "status", "logs", "run", "check", "inspect"];
    for (const action of actions) {
      expect(() => validateDevAction(action)).not.toThrow();
    }
  });

  it("rejects invalid dev actions", () => {
    expect(() => validateDevAction("build")).toThrow(/Unknown dev action/);
  });
});

describe("validateConfigAction", () => {
  it("accepts valid config actions", () => {
    const actions = ["list", "get", "set", "env"];
    for (const action of actions) {
      expect(() => validateConfigAction(action)).not.toThrow();
    }
  });

  it("rejects invalid config actions", () => {
    expect(() => validateConfigAction("delete")).toThrow(/Unknown config action/);
  });
});
