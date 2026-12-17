# ShadcnVueBlocksLearn · shadcn-vue 整页 Block 陈列馆

把 shadcn-vue 官网 `/blocks` 的 **34 套 `new-york-v4` 整页 block** 原样搬进一个独立的 Vue 3 项目里，每套一个独立路由，方便在浏览器里直接看、直接点、对照源码学习整页布局。

> 当前状态：**只完成了项目文档与清单**，工程与源码尚未初始化（下一步从 `AGENTS.md` 第 7 节的阶段 0 开始）。

## 与另一个项目的关系

- 本项目与 `..\ShadcnVueNovaComponentAppearanceLearn`（Nova 68 组件图鉴 + `/official` 84 张官方卡片）并列、互不依赖。
- 那个项目是 `reka-nova` 皮肤；本项目保持 **`new-york-v4` 官网原味**，以后可能再换 Nova。

## 规划中的页面

| 路径 | 内容 |
| --- | --- |
| `/` | 34 套 block 的分组入口墙（Dashboard 1、Products 1、Login 5、Signup 5、OTP 5、Sidebar 17） |
| `/blocks/:name` | 单套整页 block 预览（如 `/blocks/dashboard-01`、`/blocks/sidebar-15`） |

## 快速开始（工程初始化后）

```bash
pnpm install
pnpm dev            # 本地预览（自然人用）
pnpm build          # 类型检查 + 生产构建（唯一验收标准）
pnpm preview        # 预览 dist/
```

## 文档

- [AGENTS.md](./AGENTS.md)：项目定位、技术栈与依赖策略、目录规划、数据源规则、验收清单。
- [docs/README.md](./docs/README.md)：文档索引与阅读顺序。
- [docs/00-计划与清单.md](./docs/00-计划与清单.md)：34 套 block 清单、分组、文件数、阶段计划。
- [docs/01-数据源与适配说明.md](./docs/01-数据源与适配说明.md)：快照与 registry 数据源、new-york-v4 主题、依赖策略、适配清单。

## 数据来源

- 34 套 block 源码：本地只读快照 `..\shadcn-gallery\src\data\items\block\<name>.json`（来自 `unovue/shadcn-vue` `dev` 分支的 `new-york-v4` blocks）。
- 27 个 UI 组件与主题变量：官方 registry `https://shadcn-vue.com/r/styles/new-york-v4/<name>.json`。
