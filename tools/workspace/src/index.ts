import { cac } from "cac";
import { runScaffold } from "./scaffold/index.js";
import { runDev } from "./dev/index.js";
import { runConfig } from "./config-cmd/index.js";

function exitWithError(error: unknown): never {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

process.on("uncaughtException", exitWithError);
process.on("unhandledRejection", exitWithError);

const cli = cac("tools-workspace");

cli
  .command("scaffold <type> <name>", "Create a new project component / 创建新的项目组件")
  .option("--mode <mode>", "Skill mode: prototype|template|deck|design-system|image|video")
  .option("--surface <surface>", "Surface: web|html|video|image|pdf|pptx")
  .option("--platform <platform>", "Platform: desktop|mobile|print")
  .option("--scenario <scenario>", "Scenario: marketing|engineering|operations|creator|editorial")
  .option("--triggers <list>", "Comma-separated trigger phrases")
  .option("--design-system <bool>", "Requires design system? (default: false)")
  .option("--craft <list>", "Comma-separated craft module references")
  .option("--lang <lang>", "Language: en|zh-CN (default: en)")
  .option("--force", "Overwrite if target exists")
  .action(async (type: string, name: string, options: Record<string, unknown>) => {
    await runScaffold(type, name, options);
  });

cli
  .command("dev <action> [app]", "Dev workflow shortcuts / 开发工作流快捷命令")
  .option("--daemon-port <port>", "Daemon port")
  .option("--web-port <port>", "Web port")
  .option("--namespace <ns>", "Namespace")
  .option("--prod", "Production mode")
  .option("--json", "JSON output")
  .option("--expr <expr>", "Expression to evaluate (inspect)")
  .option("--path <path>", "Screenshot path (inspect)")
  .option("--selector <sel>", "CSS selector (inspect)")
  .option("--timeout <ms>", "Timeout (inspect)")
  .action(async (action: string, app: string | undefined, options: Record<string, unknown>) => {
    await runDev(action, app, options);
  });

cli
  .command("config <action> [key] [value]", "Manage project configuration / 管理项目配置")
  .option("--json", "JSON output")
  .option("--global", "Use global config (~/.config/open-design/)")
  .option("--lang <lang>", "Language: en|zh-CN (default: en)")
  .action(async (action: string, key: string | undefined, value: string | undefined, options: Record<string, unknown>) => {
    await runConfig(action, key, value, options);
  });

cli.help();
cli.parse();
