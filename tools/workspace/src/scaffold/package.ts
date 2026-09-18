import type { Locale } from "../i18n.js";

interface ScaffoldFile {
  path: string;
  content: string;
}

export async function scaffoldPackage(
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
      main: "./dist/index.mjs",
      types: "./dist/index.d.ts",
      exports: {
        ".": {
          import: "./dist/index.mjs",
          types: "./dist/index.d.ts",
        },
      },
      scripts: {
        build: "node ./esbuild.config.mjs && tsc -p tsconfig.json --emitDeclarationOnly",
        dev: "tsx ./src/index.ts",
        test: "vitest run",
        typecheck: "tsc -p tsconfig.json --noEmit",
      },
      devDependencies: {
        "@types/node": "24.12.2",
        esbuild: "0.28.0",
        tsx: "4.22.2",
        typescript: "6.0.3",
        vitest: "4.1.6",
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

  const esbuildConfig = `import { build } from "esbuild";

await build({
  bundle: true,
  entryPoints: ["./src/index.ts"],
  format: "esm",
  outfile: "./dist/index.mjs",
  packages: "external",
  platform: "node",
  target: "node24",
});
`;

  const indexTs = `export function hello(): string {
  return "${name}";
}
`;

  return [
    { path: `packages/${name}/package.json`, content: packageJson + "\n" },
    { path: `packages/${name}/tsconfig.json`, content: tsconfig + "\n" },
    { path: `packages/${name}/esbuild.config.mjs`, content: esbuildConfig },
    { path: `packages/${name}/src/index.ts`, content: indexTs },
  ];
}
