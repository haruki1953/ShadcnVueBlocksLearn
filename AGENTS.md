# AGENTS.md

> 全局 `AGENTS.md`（`~/.config/opencode/AGENTS.md`）已经覆盖：双机分工、工具链与代理、Syncthing 规则、git 权限、资源约束、语言要求。
> **本文件只写这个项目专属的内容**：定位、技术栈与依赖策略、目录规划、数据源、适配规则、验收标准。

## 0. 当前状态与交接速览（2026-12-30）

- **阶段 0–4 已全部完成**并提交；自然人在 2026-12-17 反馈“效果很好”。后续只做增量需求，不要重搬或重构已有成果。
- 2026-12-30 增量：预览页“返回入口墙”改为优先 `router.back()`，入口墙滚动进度可保留（`docs/01` §5.4、`docs/02` §8）；已配置 GitHub 远端并授权推送 `main`（见 §8）；已部署 Cloudflare Pages 在线预览 <https://shadcnvueblockslearn.pages.dev/>（根路径与 `/blocks/:name` 直接访问均 200）。
- 现有产物：34/34 套整页 block、入口墙 `/`、预览页 `/blocks/:name`、浅深色主题与持久化、34 套代表性交互；最终验证数据见 `docs/00` §6 与 `docs/02` §7。
- 常用入口：

| 想做什么 | 先看哪里 |
| --- | --- |
| 本地运行 / 构建 / 类型检查 | §3；预览端口被占用时看 `docs/02` §6 |
| 找某套 block / 核对验证结果 | `docs/00-计划与清单.md` |
| 改 block / 重拉 registry / 查适配与已知限制 | `docs/01-数据源与适配说明.md` §4–§7 |
| 排查构建、拖拽、分页、悬浮条、Chrome headless 问题 | `docs/02-踩坑与验证笔记.md` |
| 记外部 UI 拆解 / 设计调研 / 学习笔记 | `notes/README.md`（新增 `YYYY-MM-DD-主题.md` 并登记） |
| 项目外壳与路由 | `src/pages/BlocksIndexPage.vue`、`src/pages/BlockViewPage.vue`、`src/router/` |

## 1. 项目定位

- **shadcn-vue 整页 Block 陈列馆**：把 shadcn-vue 官网 `/blocks` 里的 **34 套 `new-york-v4` 整页 block** 原样搬进本项目运行，每套一个独立路由，首页是按类别分组的入口墙。
- 与 `E:\Project\TempProject\LearnProject261212\ShadcnVueNovaComponentAppearanceLearn`（Nova 68 组件图鉴 + `/official` 84 张官方卡片）是**并列的独立项目**：不互相依赖、不共享 `node_modules`、不互相 import。那个项目是 `reka-nova` 皮肤，本项目保持 **`new-york-v4` 官网原味**。
- 以后可能换成 Nova 皮肤，**到时另说**；当前不要提前改。
- 目的：学习**整页布局怎么用 shadcn-vue 组件拼出来**（仪表盘、数据表、登录 / 注册 / OTP 表单页、17 种侧栏布局），可看可交互，不是产品模板，没有后端 / 登录 / 真实业务逻辑。
- 范围：只搬这 34 套整页 block；不搬 23 个图表卡片、393 个 demo、8 套皮肤、整站克隆（需要时再单独讨论）。
- 取舍：**原味与可运行 > 工程复杂度**。尽量保留官网原结构、原类名、原文案；必要适配逐条记录在 `docs/01-数据源与适配说明.md`。
- 底线：`pnpm build` 必须通过；34 套路由刷新不能 404 / 白屏；1600px 与 390px 宽度下不能出现页面级横向滚动；全站构建后无控制台报错。

## 2. 技术栈与依赖策略

目标版本与 `ShadcnVueNovaComponentAppearanceLearn` 对齐，最大化复用本机 pnpm store：

| 层 | 选型 | 版本 | 备注 |
| --- | --- | --- | --- |
| 框架 | Vue 3 + TypeScript | 3.5.47 / ~6.0.3 | 全部 `<script setup lang="ts">` |
| 路由 | vue-router | 4.6.5 | history 模式，页面懒加载 |
| 构建 | Vite + `@vitejs/plugin-vue` | 8.4.3 / 6.1.1 | 别名 `@ -> src` |
| 样式 | Tailwind CSS v4 + `@tailwindcss/vite` | 4.3.5 | CSS-first，无 `tailwind.config.js` |
| 组件 | shadcn-vue **`new-york-v4`** | 27 个组件 | 源码在 `src/components/ui/`（187 个生成文件）；从官方 `new-york-v4` registry JSON 拉取 |
| 样式附加 | `shadcn-vue`（npm 包） | 2.9.0 | 只用于 `@import "shadcn-vue/tailwind.css"`（`data-open` 等 variant / 工具类） |
| 交互原语 | reka-ui | 2.12.0 | 组件本体依赖 |
| 样式合并 | `cn` | 0.5.2 | 生成物统一 `import { cn } from 'cn'` |
| 变体 | class-variance-authority | 0.7.1 | 组件变体 |
| 图标 | `@lucide/vue` | 1.91.0 | 33 套 block + dashboard 替换 + 外壳使用；已核对图标名在 1.91.0 中存在 |
| 工具库 | `@vueuse/core` | 15.1.0 | `useDark`、`useToggle` 等 |
| 验证码 | vue-input-otp | 0.4.0 | `input-otp` 组件必需 |
| 日期类型 | `@internationalized/date` | 3.12.4 | `calendar/Calendar.vue` 直接 import |
| 动画 | tw-animate-css | 1.4.0 | Tailwind v4 动画工具类 |
| 字体 | Geist Variable（自托管） | 29400 B | 从 `..\ShadcnVueNovaComponentAppearanceLearn\public\fonts\geist-latin-wght-normal.woff2` 复制；中文回退 `PingFang SC / Microsoft YaHei` |

> `package.json` 中以上依赖全部使用**精确版本**（不带 `^` / `~`），与 `ShadcnVueNovaComponentAppearanceLearn` 实际安装版本对齐。
> **注意**：shadcn-vue CLI 2.9.0 的 `init` / `add` 只支持 `reka-*` 预设，生成不了 `new-york-v4`。本项目的组件和主题变量从官方 `new-york-v4` registry JSON 获取，做法见 `docs/01-数据源与适配说明.md`。

### 额外依赖（只与 `dashboard-01` 有关）

33 套 block 只需要上面的基础依赖；只有 `dashboard-01` 需要额外处理（以下为 2026-12-17 实施后的实际结果）：

| 包 | 用途 | 实际处理 |
| --- | --- | --- |
| `@tanstack/vue-table` | `DataTable.vue` / `features.ts` | **已装 `9.3.1`**（约 66 KB） |
| `zod` | `DataTable.vue` 的 schema | **已装 `4.6.7`**（约 6 MB）；保留官方 schema，没有为省它重写数据表 |
| `dnd-kit-vue` + `@dnd-kit/abstract` | 表格行拖拽排序 | **已装 `dnd-kit-vue@0.0.2` + `@dnd-kit/abstract@0.1.21`**；必须锁 `0.1.x`（对齐 `dnd-kit-vue` 的 `^0.1.19`），不要装最新 `0.5.4`。拖拽可用且已写回行顺序 |
| `@tabler/icons-vue` | `dashboard-01` 的 36 个图标 | **未安装**；全部映射为 `@lucide/vue` 等价图标，映射表见 `docs/01` §5.1 |
| `@unovis/vue` / `@unovis/ts` | `ChartAreaInteractive.vue` 面积图 | **未安装**（依赖链含 three、leaflet、maplibre-gl 等，i3 吃不消）；用 `src/lib/vis-compat.ts` 轻量 SVG 兼容层实现面积 + 折线 + X/Y 轴 + 悬停提示 |
| `recharts` | 只在 `ChartAreaInteractive.vue` 的注释里出现 | **未安装** |

明确不装：`@unovis/*`、`@tabler/icons-vue`、`@hugeicons/*`、Pinia、Element Plus / Naive UI、shiki（暂不做源码面板）、SSR / Nuxt、unplugin 自动导入；不写单元测试。

## 3. 命令

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 本地开发预览（自然人用） |
| `pnpm build` | **唯一验收标准**：`vue-tsc -b && vite build` |
| `pnpm typecheck` | `vue-tsc -b`，与构建同一套项目引用检查 |
| `pnpm preview` | 预览 `dist/`（默认 4173 端口） |

构建注意：

- **不要**把 `typecheck` 改成 `vue-tsc --noEmit`：solution-style `tsconfig.json` 会给出“假通过”，必须用 `vue-tsc -b`。
- 主 chunk 超过 500 kB 的警告属预期，不要为了消警告做复杂拆包。
- **预览进程由自然人手动开关**：不要常驻 `pnpm preview` / `pnpm dev`；智能体为冒烟临时起的服务，验证完就关掉。
- **预览端口**：4173 可能正被兄弟项目（Nova 图鉴）的预览占用，Vite 会自动换到 4174 之类的端口而不报错；智能体冒烟请显式指定一个空闲端口并加 `--strictPort`（如 `--port 4180 --strictPort`），核对页面标题后再测，结束后只按该端口查到的本进程 PID 关闭，不要误杀 4173。Vite 8 的 `vite:command-lock` 会拦住同项目双开 preview，先清掉旧进程树再启动（详见 `docs/02` §6）。
- i3 本机 Chrome 在 `C:/Program Files/Google/Chrome/Application/chrome.exe`，可用 `--headless=new --remote-debugging-port=...` + CDP 做截图 / 控制台 / 交互冒烟（不装 Playwright）。具体做法与实测坑见 `docs/02` §6（以及 `..\ShadcnVueNovaComponentAppearanceLearn\docs\04-踩坑与验证笔记.md` 第 4 节）。

## 4. 目录规划

```
ShadcnVueBlocksLearn/
├── AGENTS.md
├── README.md
├── .gitignore
├── docs/                               # 项目基线文档（改实现必须同步）
│   ├── README.md                       # 文档索引与阅读顺序
│   ├── 00-计划与清单.md                 # 34 套 block 清单、分组、阶段、验收
│   ├── 01-数据源与适配说明.md           # 数据源、主题、依赖、适配清单
│   ├── 02-踩坑与验证笔记.md             # 实测踩坑、Chrome headless 方法与最终验证结果
│   └── new-york-v4-theme-neutral.json  # 官方 theme-neutral 原始快照（基线）
├── notes/                              # 调研 / 设计 / 学习笔记（不直接约束实现）
│   ├── README.md                       # 笔记索引、写法约定、新增步骤
│   └── 2026-12-17-opencode-console-ui.md  # 外部 UI 拆解示例：opencode.ai/console 布局
├── public/
│   ├── favicon.svg                     # 2×2 方块图标
│   ├── placeholder.svg                 # 登录/注册/OTP 分栏页大图占位
│   ├── fonts/geist-latin-wght-normal.woff2  # Geist Variable 自托管字体
│   └── avatars/shadcn.jpg              # 侧栏/仪表盘头像
├── src/
│   ├── components/
│   │   ├── ui/                         # 27 个 new-york-v4 组件（187 个生成文件，尽量不改）
│   │   └── blocks/ThemeToggle.vue      # 预览 / 入口墙共用的主题切换按钮
│   ├── blocks/                         # 34 套官方 block 源码，保持 page.vue + components/ 结构（共 120 个文件）
│   │   ├── dashboard-01/
│   │   │   ├── page.vue
│   │   │   └── components/*.vue、features.ts
│   │   ├── login-01/ ... login-05/
│   │   ├── signup-01/ ... signup-05/
│   │   ├── otp-01/ ... otp-05/
│   │   ├── products-01/
│   │   ├── sidebar-01/ ... sidebar-16/
│   │   └── sidebar-demo/
│   ├── pages/
│   │   ├── BlocksIndexPage.vue         # `/` 入口墙（分组展示 34 套）
│   │   └── BlockViewPage.vue           # `/blocks/:name` 整页预览
│   ├── router/
│   │   ├── index.ts                    # `/`、`/blocks/:name`、catch-all -> `/`
│   │   └── blockLoaders.ts             # import.meta.glob 生成 name -> loader 映射
│   ├── composables/useTheme.ts         # useDark({ storageKey: 'shadcn-blocks-theme', initialValue: 'light' })
│   ├── data/blocks.ts                  # 34 套元数据：name/title/中文说明/分组/文件数/组件
│   ├── lib/
│   │   ├── utils.ts                    # export { cn } from 'cn'
│   │   └── vis-compat.ts               # Unovis 轻量 SVG 兼容层（dashboard-01 图表）
│   ├── App.vue                         # RouterView
│   ├── main.ts                         # createApp(App).use(router)
│   └── style.css                       # new-york-v4 theme-neutral + @theme inline + Geist 字体
├── index.html
└── vite.config.ts
```

### 路由与页面约定

- `/`：入口墙，按 6 组展示全部 34 套：Dashboard 1、Products 1、Login 5、Signup 5、OTP 5、Sidebar 17（`sidebar-01`~`sidebar-16` + `sidebar-demo`）。
- `/blocks/:name`：整页渲染对应 block 的 `page.vue`。34 套 block 本身自带 `min-h-svh` 全屏布局，**不要在外面套居中容器或卡片**；返回入口 / 主题切换做成固定底部居中的两个图标悬浮按钮（`pb-16` 给悬浮条留滚动余量，避免遮挡底部分页 / 页脚；实际实现见 `docs/01` §5.4 与 `docs/02` §5）。
- 未知 `name`：显示 NotFound 兜底 + 返回入口，不白屏；未知顶层路径 catch-all 重定向 `/`。
- 路由懒加载：用 `import.meta.glob('../blocks/*/page.vue')` 生成 name → loader 映射，避免把 34 套全部打进首屏。
- 主题：`useDark({ storageKey: 'shadcn-blocks-theme', initialValue: 'light' })`，入口页与预览页共用。

### 数据流

- 34 套源码来自本地快照 `E:\Project\TempProject\LearnProject261212\shadcn-gallery\src\data\items\block\<name>.json`（只读参考，**不要修改 shadcn-gallery**）。
- 快照里的 `files[].content` 已经把 registry import 重写成本项目形式：`@/components/ui/...`；但实测仍有两类缺陷需在提取时修正：① `components/` 内组件的 `./components/Xxx.vue` 要改成 `./Xxx.vue`（14 个文件 38 处）；② `otp-02/page.vue` 的 `~/registry/.../OTPForm.vue` 要改成 `./components/OTPForm.vue`。`rawContent` 是未重写的官方原码，仅作对照。
- 提取时保持 `page.vue` + `components/` 原目录结构，落到 `src/blocks/<name>/`；除上述路径修正与 `docs/01` 适配清单登记的条目外，不改 block 内容。
- 34 套清单与顺序在 `src/data/blocks.ts` 与 `docs/00-计划与清单.md` 同步维护。

### 文档与笔记约定

- `docs/` 是**项目基线文档**：`00`（计划与验收结果）、`01`（数据源、依赖、适配清单、已知限制）、`02`（踩坑与验证方法）；改代码 / 改行为 / 发现新坑时同步更新对应文档，事实以实测为准。
- `notes/` 是**调研与学习笔记**：记录外部产品 UI 拆解、设计灵感、组件方案对比、阅读笔记等；不直接约束项目实现。新增规则见 `notes/README.md`：
  - 文件名 `YYYY-MM-DD-主题.md`，一篇一个主题；在 `notes/README.md` 的清单登记；
  - 开头写日期、来源链接、结论摘要；外部页面注明查看时的构建号 / 资源文件名；
  - 区分实测与推测；可贴少量关键 class / 模板片段，不放第三方大段源码或大图；
  - 如果笔记里的方案后来落地到代码，把对应结论同步回 `docs/01` / `docs/02`。
- 目录分工不要混：`docs/` 不放随手调研，`notes/` 不放项目必须遵守的规范。

## 5. 数据源与适配规则（重点）

- **组件源码**：`https://shadcn-vue.com/r/styles/new-york-v4/<name>.json`（已实测 200）。`files[].path` 形如 `registry/new-york-v4/ui/<name>/<File>.vue`，落盘到 `src/components/ui/<name>/<File>.vue`；`files[].content` 写入时**必须**把 `@/registry/new-york-v4/ui/` 改写成 `@/components/ui/`（实测涉及 18 个文件），其余保持原样（保留 `data-slot`、`group/xxx`、类名）。`chart/index.ts` 的 `@unovis/vue` 转出改为 `@/lib/vis-compat`。
- **需要的 27 个 UI 组件**（23 个 block 直接 import + 4 个传递依赖）：
  `avatar`、`badge`、`breadcrumb`、`button`、`calendar`、`card`、`chart`、`checkbox`、`collapsible`、`dialog`、`dropdown-menu`、`field`、`input`、`input-otp`、`label`、`pagination`、`popover`、`select`、`separator`、`sidebar`、`switch`、`table`、`tabs` + `native-select`、`sheet`、`skeleton`、`tooltip`。
- **主题变量**：`https://shadcn-vue.com/r/styles/new-york-v4/theme-neutral.json` 的 `cssVars.light` / `cssVars.dark`（neutral 是官网默认 base color；原始 JSON 已存到 `docs/new-york-v4-theme-neutral.json`）。写进 `src/style.css` 的 `:root` / `.dark`，再用 Tailwind v4 的 `@theme inline` 映射；结构可参考 `..\ShadcnVueNovaComponentAppearanceLearn\src\style.css` 与 `docs\02-Nova样式变量系统.md`，但 token 值换成本项目的 theme-neutral。
- **公共资源**（缺了会裂图，必须放进 `public/`）：
  - `/placeholder.svg`（`login-02/04`、`signup-02/04`、`otp-02/04` 用）
  - `/avatars/shadcn.jpg`（`dashboard-01`、`sidebar-07/08/09/12/15/16` 用）
  - 官方来源（2026-12-17 实测 raw 直连超时，改用 jsDelivr 同路径镜像拉取，字节数与官方一致：3253 B / 23707 B）：
    - `https://raw.githubusercontent.com/unovue/shadcn-vue/dev/apps/v4/public/placeholder.svg`（镜像：`https://cdn.jsdelivr.net/gh/unovue/shadcn-vue@dev/apps/v4/public/placeholder.svg`）
    - `https://raw.githubusercontent.com/unovue/shadcn-vue/dev/apps/v4/public/avatars/shadcn.jpg`（镜像：`https://cdn.jsdelivr.net/gh/unovue/shadcn-vue@dev/apps/v4/public/avatars/shadcn.jpg`）
- **自动导入缺失**：官方靠自动导入。实测 `dashboard-01/components/ChartAreaInteractive.vue` 缺 `ref`、`computed`，`dashboard-01/components/DataTable.vue` 缺 `h`、`ref`；搬入时显式补 `import { computed, ref } from "vue"` / `import { ..., h, ... } from "vue"`。其余文件若类型检查报未定义，按同样方式补，并记录。
- **图标**：33 套用 `@lucide/vue`（61 个名称已核对存在于 1.91.0）；`dashboard-01` 的 36 个 `@tabler/icons-vue` 图标已全部替换为 Lucide 等价图标（未安装 Tabler），映射表见 `docs/01` §5.1。
- **图表**：`dashboard-01` 的 `ChartAreaInteractive.vue` 已改用 `src/lib/vis-compat.ts` 轻量 SVG 兼容层（面积 + 折线 + X/Y 轴 + 悬停提示），不装 Unovis。
- **入口页 / 预览页外壳**的改动不要写进 `src/blocks/` 内部；block 内部只做 import / 自动导入 / 依赖替换 / 已在 `docs/01` §5 登记的少量可用性修复（如 `products-01` 分页、`dashboard-01` 拖拽写回）。
- **重新拉取 / 覆盖前必读**：以下是为了本项目可运行而做的本地修改，重拉 registry 或重新提取快照后会被覆盖，必须保留或重新应用（完整说明与差异见 `docs/01` §5）：
  - `src/components/ui/**` 里 18 个文件的 registry import 改写；`chart/index.ts` 改为从 `@/lib/vis-compat` 转出；`src/lib/vis-compat.ts` 不要删；
  - 提取快照时修正 `components/` 内组件的 `./components/Xxx.vue` → `./Xxx.vue`，以及 `otp-02/page.vue` 的 `~/registry/...` import 与深色图片压暗类；
  - `dashboard-01`：`ChartAreaInteractive.vue` 的显式 Vue 导入 / Unovis 兼容层替换 / `void description` / `_` 参数；`DataTable.vue` 的显式导入、本地 `rows` + `@drag-end` 写回、首挂载 60ms 重挂载；`DragHandle.vue` 去掉未用解构；36 个 Tabler 图标已换 Lucide（映射见 `docs/01` §5.1）；
  - `products-01/components/ProductsTable.vue` 的 10 条/页真实分页；`src/pages/BlockViewPage.vue` 的 `pb-16` + 底部居中悬浮条（避免挡住分页 / 页脚）。

## 6. 代码约定

- 全部 `<script setup lang="ts">`；只写语义色（`bg-background`、`text-muted-foreground`、`border-border` 等），不写具体色阶，否则深色模式必漏。
- 不写 `<style scoped>`（Teleport 出去的浮层会失效）；确有必要写全局样式并注明原因。
- `src/components/ui/` 是官方生成物：需要不同行为时在外层包一层；必须改时加 `// 本地改动：<原因>` 并记录到 `docs/01-数据源与适配说明.md`。
- `src/blocks/` 保持官网原结构、原类名、原文案；每一处与官方的偏差都记录到 `docs/01` 的适配清单。
- 图片只用 `public/` 本地资源；页面不发网络请求。
- 不引入新的 npm 依赖，除非在第 2 节依赖策略内；装之前先看有没有可复用方案。
- 事实以源码 / 实测为准；没验证过的接口不写进文档；改了行为同步改文档。

## 7. 实施阶段（建议，完成后勾选）

- [x] 阶段 0：初始化工程（Vite + Vue + TS + Tailwind v4 + `@ -> src` + `src/style.css` 主题快照 + Geist 字体 + `public/` 资源 + `.gitignore`）。
- [x] 阶段 1：拉取 27 个 `new-york-v4` UI 组件并 `pnpm typecheck` 通过。
- [x] 阶段 2：搬 33 套轻量 block（login / signup / otp / products / sidebar 17 套）与入口页、路由；`pnpm build` 通过 + headless 冒烟。
- [x] 阶段 3：搬 `dashboard-01`（表格 + 拖拽 + 图表兼容层 + 图标替换），确认额外依赖可接受。
- [x] 阶段 4：34 套全量 QA、更新文档与验收清单、提交。

每个阶段一个能跑通的提交节点，不攒大提交。

## 8. Git 约定

- 沿用全局规则：只做 `status / log / diff / add / commit / branch / tag`；**禁止** `reset --hard`、`checkout -- .`、`clean -fd`、`stash`、`rebase`、`merge`。
- **已授权** i3 把 `main` 普通推送到 GitHub 仓库 `https://github.com/haruki1953/ShadcnVueBlocksLearn`（`git push -u origin main`）；仍然**禁止** `push --force`。
- 提交作者固定 `opencode-ai <ai@local>`，`core.autocrlf = false`；提交信息中文 `type(scope): 描述`（type 取 `feat / fix / refactor / style / docs / chore`）。
- 提交前必须 `pnpm build` 通过；`.gitignore` 忽略 `node_modules/`、`dist/` 等。

## 9. 验收清单

- [x] `pnpm build` 通过（`vue-tsc -b` 无错误 + Vite 构建成功）。
- [x] 34 套 block 全部有路由 `/blocks/:name`，直接刷新不 404；入口页 `/` 列出 34 套且分组/计数正确（1 + 1 + 5 + 5 + 5 + 17 = 34）。
- [x] 34 套页面均正常渲染、无白屏；表单 / 侧栏 / 下拉 / 弹层 / 分页 / 日历 / OTP 等关键交互可用（2026-12-17：headless 68 条浅色路由 + 34 条深色路由、交互专项 119 项、dashboard 专项 44 项全部通过）。
- [x] `dashboard-01` 图表 SVG 正常渲染；数据表筛选 / 分页可用；行拖拽可用且已写回顺序、翻页后保持（适配记录见 docs/01 §5.1 与 docs/02 §3）。
- [x] 1600px 与 390px 下无页面级横向溢出（34 套全量检查）；浅色 / 深色切换正常并持久化。
- [x] Chrome headless 冒烟：0 `Runtime.exceptionThrown` / console error / warning，0 条外部资源请求。
- [x] `/placeholder.svg`、`/avatars/shadcn.jpg` 存在且无裂图；Geist 字体生效。
- [x] `docs/00`、`docs/01`、`docs/02` 与实际一致；适配清单逐条可查。
- [x] 自然人浏览器截图验收（智能体看不到界面，布局 / 颜色 / 动画问题主动要截图，不凭空猜）——2026-12-17 自然人反馈“效果很好”；后续新增改动仍按此条主动请自然人验收。

## 10. 明确不做

- 不做 SSR / Nuxt / 后端 / 登录 / 真实业务逻辑。
- 不搬 23 个图表卡片、393 个 demo、8 套皮肤、整站克隆、旧版 deprecated 卡片；需要时再单独讨论。
- 不提前改 Nova 皮肤；当前保持 `new-york-v4` 原味。
- 暂不做源码查看面板（不引入 shiki）；不做在线代码编辑 / 沙箱 / 下载。
- 不引入 Unovis、Hugeicons 等重型依赖；不为了「看起来完整」加更多 npm 依赖。
- 不做单元测试；`pnpm build` + Chrome headless 冒烟即为验证手段。

## 11. 后续可以加（按需，不提前做）

- 入口墙卡片缩略图 / iframe 实时预览、搜索与分组筛选（可同步到 URL query）。
- 每套 block 的「查看源码」面板（复用 `?raw` glob 或 shiki）。
- 切换 Nova 皮肤（届时单独开任务）。
- 搬 23 个图表卡片。
