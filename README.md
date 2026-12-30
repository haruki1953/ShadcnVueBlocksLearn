# ShadcnVueBlocksLearn · shadcn-vue 整页 Block 陈列馆

把 shadcn-vue 官网 `/blocks` 的 **34 套 `new-york-v4` 整页 block** 原样搬进一个独立的 Vue 3 项目里，每套一个独立路由，方便在浏览器里直接看、直接点、对照源码学习整页布局。

> 仓库：<https://github.com/haruki1953/ShadcnVueBlocksLearn>
>
> 在线预览（Cloudflare Pages）：<https://shadcnvueblockslearn.pages.dev/>

> 当前状态（2026-12-30）：**阶段 0–4 已完成并获自然人确认效果良好**——34/34 套 block、入口墙、主题切换、依赖适配、headless 冒烟与文档均已落地；后续只做增量需求与笔记沉淀。2026-12-30 增量：修复预览页“返回入口墙”不保留入口墙滚动进度的问题（见 `docs/02` §8）；已部署至 Cloudflare Pages。

## 与另一个项目的关系

- 本项目与 `..\ShadcnVueNovaComponentAppearanceLearn`（Nova 68 组件图鉴 + `/official` 84 张官方卡片）并列、互不依赖、不共享 `node_modules`。
- 那个项目是 `reka-nova` 皮肤；本项目保持 **`new-york-v4` 官网原味**，以后可能再换 Nova。

## 页面

| 路径 | 内容 |
| --- | --- |
| `/` | 34 套 block 的分组入口墙：Dashboard 1、Products 1、Login 5、Signup 5、OTP 5、Sidebar 17；顶部有主题切换与分组跳转 |
| `/blocks/:name` | 单套整页 block 预览（如 `/blocks/dashboard-01`、`/blocks/sidebar-15`）；底部居中悬浮条提供“返回入口墙 + 主题切换”，未知名称有 404 兜底 |

34 套名单与中文说明见 `src/data/blocks.ts` 或 [docs/00-计划与清单.md](./docs/00-计划与清单.md)。

## 快速开始

```bash
pnpm install
pnpm dev            # 本地预览（自然人用）
pnpm build          # 类型检查 + 生产构建（唯一验收标准）
pnpm typecheck      # vue-tsc -b
pnpm preview        # 预览 dist/（默认 4173 端口；被占用时 Vite 会自动换端口）
```

局域网内其他设备查看生产预览时，显式绑定并固定端口：

```bash
pnpm preview --host 0.0.0.0 --port 4180 --strictPort
```

> 依赖版本已全部精确锁定（Vue 3.5.47、Vite 8.4.3、Tailwind 4.3.5、vue-router 4.6.5、reka-ui 2.12.0、`@lucide/vue` 1.91.0 等）；新增依赖仅 `dashboard-01` 需要的 `@tanstack/vue-table 9.3.1`、`zod 4.6.7`、`dnd-kit-vue 0.0.2` + `@dnd-kit/abstract 0.1.21`。未安装 `@unovis/*`、`@tabler/icons-vue`、`recharts`。

## 实现概要

- **UI 组件**：27 个 `new-york-v4` 组件（187 个生成文件）来自官方 registry，落盘时只改写了组件间的 registry import 路径；`chart/index.ts` 的 `@unovis/vue` 转出改为本地兼容层。
- **34 套 block**：`src/blocks/` 共 120 个文件，保持 `page.vue + components/` 结构。除快照路径修正、`dashboard-01` 的图标 / 图表 / 拖拽适配、`products-01` 的分页修复外，保持官方原码与原文案。
- **dashboard-01**：`src/lib/vis-compat.ts` 用原生 SVG 实现面积图 + 折线 + X/Y 轴 + 悬停提示；36 个 Tabler 图标映射为 Lucide；数据表支持分页、每页行数、行选择、列隐藏、行菜单、Tabs，以及行拖拽排序（顺序写回本地行数组，翻页后保持）。
- **products-01**：官方快照的分页缺少 `total` 且未切片数据，已适配为每页 10 条 / 共 2 页的真实分页；其余 Tab / Select 只维护自身 UI 状态（官方展示页做法）。
- **主题**：`theme-neutral` 的 `:root` / `.dark` token + `@theme inline` + 自托管 Geist 字体；`useDark({ storageKey: 'shadcn-blocks-theme', initialValue: 'light' })` 持久化；入口墙与预览页共用。
- **资源**：`/placeholder.svg`、`/avatars/shadcn.jpg`、`/fonts/geist-latin-wght-normal.woff2` 全部本地托管，运行时不发外部网络请求。
- **预览页返回**：悬浮条、加载失败、404 的“返回入口墙”统一调用 `backToIndex()`——上一条历史是 `/` 时 `router.back()` 复用 `savedPosition` 恢复入口墙滚动进度，否则 `router.push('/')` 回顶部。

## 验证结果（2026-12-17，Chrome headless + CDP）

- `pnpm build` 通过，无类型错误、无构建警告。
- 入口墙：34 张卡片、6 组计数 1/1/5/5/5/17；1600 与 390 无横向溢出；主题切换 + 刷新持久化通过。
- 34 套路由：1600×1000 与 390×844 浅色共 68 项、1600 深色 34 项全部通过——无 404 / 加载失败 / 横向溢出 / 裂图 / 外部请求，0 条 `Runtime.exceptionThrown` / console error / warning。
- 交互专项：119 项断言全部通过（products-01 分页、表单 / OTP 输入、Switch、Popover、Calendar、Dialog、17 个侧栏折叠与移动端 Sheet、Collapsible 分组等）；`dashboard-01` 专项 44 项断言全部通过（图表、分页、行选择、列隐藏、菜单、Tabs、侧栏、拖拽及顺序保持）。
- 公共资源均 200；`document.fonts.check('16px "Geist Variable"') === true`。
- 自然人已在浏览器中查看并反馈“效果很好”（2026-12-17）；后续改动仍以浏览器实看为准。

详细适配： [docs/01-数据源与适配说明.md](./docs/01-数据源与适配说明.md)；踩坑与验证方法： [docs/02-踩坑与验证笔记.md](./docs/02-踩坑与验证笔记.md)。

## 文档与笔记

- [AGENTS.md](./AGENTS.md)：项目定位、当前状态、技术栈与实际依赖、目录结构、数据源规则、阶段与验收清单。
- [docs/README.md](./docs/README.md)：项目基线文档索引与阅读顺序。
- [docs/00-计划与清单.md](./docs/00-计划与清单.md)：34 套 block 清单、分组、阶段勾选、验收结果。
- [docs/01-数据源与适配说明.md](./docs/01-数据源与适配说明.md)：快照与 registry 数据源、主题、实际依赖版本、逐条适配清单、已知限制。
- [docs/02-踩坑与验证笔记.md](./docs/02-踩坑与验证笔记.md)：构建 / 类型 / 拖拽 / 分页 / 悬浮条 / Chrome headless 实测踩坑与最终验证数据。
- [notes/README.md](./notes/README.md)：调研 / 设计 / 学习笔记索引与写法约定（与 `docs/` 分开：不直接约束实现）。
  - [notes/2026-12-17-opencode-console-ui.md](./notes/2026-12-17-opencode-console-ui.md)：`opencode.ai/console` 是否用 shadcn、顶部导航 + 圆角内容面板的源码拆解与 shadcn-vue 复刻思路。

## 数据来源

- 34 套 block 源码：本地只读快照 `..\shadcn-gallery\src\data\items\block\<name>.json`（来自 `unovue/shadcn-vue` `dev` 分支的 `new-york-v4` blocks）。
- 27 个 UI 组件与主题变量：官方 registry `https://shadcn-vue.com/r/styles/new-york-v4/<name>.json`。
- 公共资源：`unovue/shadcn-vue` 的 `apps/v4/public/placeholder.svg` 与 `apps/v4/public/avatars/shadcn.jpg`（本次经 jsDelivr 镜像拉取，与官方文件字节数一致）。
