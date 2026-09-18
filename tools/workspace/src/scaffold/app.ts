import type { Locale } from "../i18n.js";

interface ScaffoldFile {
  path: string;
  content: string;
}

export async function scaffoldApp(
  name: string,
  _options: Record<string, unknown>,
  _locale: Locale,
): Promise<ScaffoldFile[]> {
  const packageJson = JSON.stringify(
    {
      name: `@open-design/${name}`,
      version: "0.7.0",
      private: true,
      type: "module",
      scripts: {
        build: "tsc -p tsconfig.json",
        dev: "tsx ./src/index.ts",
        typecheck: "tsc -p tsconfig.json --noEmit",
      },
      devDependencies: {
        "@types/node": "24.12.2",
        typescript: "6.0.3",
      },
      engines: {
        node: "~24",
      },
    },
    null,
    2,
  );

  const tsconfig = JSON.stringify(
    {
      compilerOptions: {
        allowSyntheticDefaultImports: true,
        declaration: true,
        declarationMap: true,
        esModuleInterop: true,
        forceConsistentCasingInFileNames: true,
        isolatedModules: true,
        lib: ["ES2024"],
        module: "NodeNext",
        moduleResolution: "NodeNext",
        outDir: "dist",
        resolveJsonModule: true,
        rootDir: "src",
        skipLibCheck: true,
        strict: true,
        target: "ES2024",
        types: ["node"],
      },
      include: ["src/**/*.ts"],
    },
    null,
    2,
  );

  const indexTs = `export function main(): void {
  console.log("${name} is running");
}

main();
`;

  return [
    { path: `apps/${name}/package.json`, content: packageJson + "\n" },
    { path: `apps/${name}/tsconfig.json`, content: tsconfig + "\n" },
    { path: `apps/${name}/src/index.ts`, content: indexTs },
  ];
}
