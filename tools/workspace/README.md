# tools-workspace

Open Design 工作区管理 CLI — 脚手架生成、开发工作流、配置管理。

## 安装

```bash
pnpm install
```

`postinstall` 会自动构建 `tools/workspace`。也可手动构建：

```bash
pnpm --filter @open-design/tools-workspace build
```

## 用法

```bash
pnpm tools-workspace <command> [options]
```

## 命令

### scaffold — 脚手架生成

创建标准化的项目组件，包含正确的文件结构和元数据。

```bash
pnpm tools-workspace scaffold <type> <name> [options]
```

**支持的类型：**

| 类型 | 说明 | 生成文件 |
|------|------|----------|
| `skill` | 技能 | `skills/<name>/SKILL.md` |
| `design-template` | 设计模板 | `design-templates/<name>/SKILL.md` |
| `craft-module` | Craft 模块 | `craft/<name>.md` |
| `design-system` | 设计系统 | `DESIGN.md` + `tokens.css` + `components.html` |
| `plugin` | 插件 | `open-design.json` + `SKILL.md` |
| `app` | 应用 | `package.json` + `tsconfig.json` + `src/index.ts` |
| `package` | 共享包 | `package.json` + `tsconfig.json` + `esbuild.config.mjs` + `src/index.ts` |

**选项：**

| 选项 | 说明 | 默认值 |
|------|------|--------|
| `--mode` | 模式: prototype / template / deck / design-system / image / video | prototype |
| `--surface` | 输出目标: web / html / video / image / pdf / pptx | web |
| `--platform` | 平台: desktop / mobile / print | desktop |
| `--scenario` | 场景: marketing / engineering / operations / creator / editorial | — |
| `--triggers` | 触发词（逗号分隔） | 使用 name |
| `--design-system` | 是否需要设计系统 | false |
| `--craft` | 依赖的 craft 模块（逗号分隔） | — |
| `--lang` | 输出语言: en / zh-CN | en |
| `--force` | 覆盖已存在的目标目录 | false |

**示例：**

```bash
# 创建技能
pnpm tools-workspace scaffold skill my-deck \
  --mode deck --surface web \
  --triggers "pitch deck,路演,融资" \
  --design-system true \
  --craft "typographic-rhythm,pixel-discipline"

# 创建设计系统
pnpm tools-workspace scaffold design-system corporate-blue

# 创建插件
pnpm tools-workspace scaffold plugin my-plugin --tier examples

# 创建新的共享包
pnpm tools-workspace scaffold package my-utils

# 中文提示
pnpm tools-workspace scaffold skill weekly-report --lang zh-CN
```

### dev — 开发工作流

代理 `pnpm tools-dev`，参数完全透传。

```bash
pnpm tools-workspace dev <action> [app] [options]
```

**支持的操作：** `start` / `stop` / `restart` / `status` / `logs` / `run` / `check` / `inspect`

**选项：**

| 选项 | 说明 |
|------|------|
| `--daemon-port <port>` | Daemon 端口 |
| `--web-port <port>` | Web 端口 |
| `--namespace <ns>` | 命名空间 |
| `--prod` | 生产模式 |
| `--json` | JSON 输出 |
| `--expr <expr>` | 执行表达式（inspect 专用） |
| `--path <path>` | 截图保存路径（inspect 专用） |
| `--selector <sel>` | CSS 选择器（inspect 专用） |
| `--timeout <ms>` | 超时时间（inspect 专用） |

**示例：**

```bash
pnpm tools-workspace dev start              # 启动全部
pnpm tools-workspace dev start web          # 只启动 web
pnpm tools-workspace dev stop               # 停止全部
pnpm tools-workspace dev status --json      # JSON 状态
pnpm tools-workspace dev logs               # 查看日志
pnpm tools-workspace dev restart            # 重启
pnpm tools-workspace dev check              # 健康检查
pnpm tools-workspace dev run web --daemon-port 17456 --web-port 17573
pnpm tools-workspace dev inspect desktop screenshot --path /tmp/screenshot.png
```

### config — 配置管理

读写项目级配置，存储在 `.od-config.json`。

```bash
pnpm tools-workspace config <action> [key] [value] [options]
```

**支持的操作：**

| 操作 | 说明 |
|------|------|
| `list` | 列出所有配置项 |
| `get <key>` | 获取指定配置值 |
| `set <key> <value>` | 设置配置值（自动识别字符串/数字/布尔） |
| `env` | 显示 OD_ 相关环境变量 |

**选项：**

| 选项 | 说明 |
|------|------|
| `--json` | JSON 格式输出 |
| `--global` | 操作全局配置（`~/.config/open-design/config.json`） |
| `--lang` | 输出语言: en / zh-CN |

**示例：**

```bash
# 设置配置
pnpm tools-workspace config set dev.namespace my-ns
pnpm tools-workspace config set dev.daemon-port 17456
pnpm tools-workspace config set scaffold.lang zh-CN

# 查看配置
pnpm tools-workspace config list
pnpm tools-workspace config list --json
pnpm tools-workspace config get dev.namespace

# 删除配置（设为 null）
pnpm tools-workspace config set dev.namespace null

# 环境变量
pnpm tools-workspace config env
pnpm tools-workspace config env --json

# 全局配置
pnpm tools-workspace config set scaffold.author "My Name" --global
```

## 开发

```bash
# 构建
pnpm --filter @open-design/tools-workspace build

# 类型检查
pnpm --filter @open-design/tools-workspace typecheck

# 运行测试
pnpm --filter @open-design/tools-workspace test

# 开发模式（无需构建，直接用 tsx 运行）
pnpm --filter @open-design/tools-workspace dev -- --help
```

## 目录结构

```
tools/workspace/
├── bin/tools-workspace.mjs    # 入口（检查 dist/ 后加载）
├── esbuild.config.mjs         # 构建配置
├── package.json
├── tsconfig.json
├── src/
│   ├── index.ts               # CLI 注册（cac）
│   ├── config.ts              # 工作区根目录解析、配置文件读写
│   ├── validate.ts            # 名称/类型校验
│   ├── fs-utils.ts            # 文件系统工具
│   ├── subprocess.ts          # 子进程调用工具
│   ├── i18n.ts                # 双语文本（en / zh-CN）
│   ├── scaffold/              # 脚手架生成器
│   │   ├── index.ts           # 路由
│   │   ├── skill.ts
│   │   ├── design-template.ts
│   │   ├── craft-module.ts
│   │   ├── design-system.ts
│   │   ├── plugin.ts
│   │   ├── app.ts
│   │   └── package.ts
│   ├── dev/                   # 开发命令代理
│   │   └── index.ts
│   └── config-cmd/            # 配置命令
│       └── index.ts
└── tests/                     # 测试
    ├── validate.test.ts
    ├── scaffold.test.ts
    └── config-cmd.test.ts
```
