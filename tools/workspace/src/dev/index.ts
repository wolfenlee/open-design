import { validateDevAction } from "../validate.js";
import { runToolCommand } from "../subprocess.js";
import { findWorkspaceRoot } from "../config.js";

export async function runDev(
  action: string,
  app: string | undefined,
  options: Record<string, unknown>,
): Promise<void> {
  validateDevAction(action);

  const rootDir = findWorkspaceRoot();

  const args = ["tools-dev", action];
  if (app) args.push(app);

  if (options["daemon-port"]) args.push(`--daemon-port`, String(options["daemon-port"]));
  if (options["web-port"]) args.push(`--web-port`, String(options["web-port"]));
  if (options.namespace) args.push("--namespace", String(options.namespace));
  if (options.prod) args.push("--prod");
  if (options.json) args.push("--json");

  if (action === "inspect") {
    if (options.expr) args.push("--expr", String(options.expr));
    if (options.path) args.push("--path", String(options.path));
    if (options.selector) args.push("--selector", String(options.selector));
    if (options.timeout) args.push("--timeout", String(options.timeout));
  }

  const result = await runToolCommand(args, { cwd: rootDir });
  process.exit(result.exitCode);
}
