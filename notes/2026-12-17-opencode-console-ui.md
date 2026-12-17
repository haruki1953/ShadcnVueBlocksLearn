# opencode.ai/console UI 拆解：顶部导航 + 圆角内容面板

- **日期**：2026-12-17
- **来源**：`https://opencode.ai/console/`（落地页，HTML `data-build="d85257088c7b"`）、`https://opencode.ai/console/login` 引用的控制台应用资源（`/console/assets/index-CJdhfCtO.js`、`shell-COsSX8mE.js`、`index-sWwLQfPR.css` 等），以及 `console/_build/assets/*` 的落地页资源。
- **问题**：这个控制台用的是 shadcn 吗？黑色整屏背景、顶部约 50px 的导航行、下方距屏幕边缘约 10px 的大圆角灰色内容区，是用的什么组件？

## 结论摘要

1. **不是 shadcn**。至少从 2026-12-17 这版线上资源看，`/console` 落地页是自定义 CSS（`console-landing-*`）；登录后的控制台应用使用 **SolidJS 编译产物 + Kobalte 无头组件 + Tailwind CSS + 自有 `v2` 设计令牌**（`--v2-*`、`--oc-*`、`data-component="button-v2"` 等）。没有发现 shadcn 的 `Sidebar` / `SidebarInset` / `NavigationMenu` 组件或官方 CSS 变量结构。
2. 这种布局是控制台**自己写的 App Shell / 圆角面板**，不是某个现成 shadcn block：
   - 外层容器负责黑色/深色背景、整屏高度和约 8px 的内边距（Tailwind `p-2` = `0.5rem` = 8px，视觉上接近 10px）；
   - 内部圆角面板用 `rounded-t-[10px] rounded-b-[14px]`、`bg-background`、`shadow-[var(--v2-elevation-raised)]`；
   - 顶部导航是一个自定义 `<header>`（`h-12` = 48px ≈ 50px），里面放折叠按钮、面包屑 `<nav>`、组织切换器、账单入口、账户菜单等；弹层类交互用 Kobalte 的 Popover / Menu / HoverCard / Tabs 等原语。
3. 如果想在 **shadcn 体系**里做同款布局，最接近的是 **Sidebar 的 `variant="inset"`**（`SidebarProvider` + `<Sidebar variant="inset">` + `SidebarInset`，本项目里对应官方 `sidebar-08`）；如果只是“顶部导航 + 下面一块圆角大面板”，直接用 `flex h-dvh flex-col` 外壳 + 圆角 `<main>` 更简单，也不需要引入 Sidebar。

## 实测依据（线上资源）

### 1. 技术栈线索

- 控制台登录页 `/console/login` 加载的是 `/console/assets/index-*.js`、`shell-*.js`、`vendor-*.js`、`index-*.css` 等，模板代码形态是 SolidJS 编译输出（`template()` / `insert()` / `createSignal` 这类调用）。
- 压缩后的 `shell-*.js` 里能直接搜到 Kobalte 的运行时报错文案：
  - `[kobalte]: \`useHoverCardContext\` must be used within a \`HoverCard\` component`
  - `[kobalte]: \`useTabsContext\` must be used within a \`Tabs\` component`
  - 以及 Popper 相关的 `--kb-popper-content-available-height`。
- 组件体系是自有的 `v2` 版本：`data-component="button-v2"` / `icon-button-v2`、`select-v2`、`dialog-v2`、`menu-v2-content`、`console-drawer` 等；`data-slot` 名称（如 `dialog-header`、`select-v2-value`、`date-picker-calendar`）也来自这套组件，而不是 shadcn 的命名。
- 设计令牌是 `--v2-background-bg-deep`、`--v2-background-bg-base`、`--v2-elevation-raised` 等；Tailwind 的 `bg-background` 被映射到 `--oc-bg: var(--v2-background-bg-base)`。

> 说明：这些是从线上压缩产物里的模板字符串和 CSS 里读出来的；控制台登录后的页面需要账号，本次没有登录查看实际 DOM。

### 2. App Shell（登录后主框架）

`index-*.js` 里有一个布局组件（压缩名 `QC`，可理解为 Dashboard/App Shell），模板核心是：

```html
<!-- 外层：整屏深色背景 + 8px 内边距 -->
<div class="flex h-dvh flex-col overflow-hidden bg-[var(--v2-background-bg-deep)] px-2 pb-2 max-md:px-1 max-md:pb-1">
  <!-- 圆角内容面板 -->
  <div
    data-dashboard-panel
    class="flex min-h-0 min-w-0 w-full flex-1 flex-col overflow-hidden rounded-t-[10px] rounded-b-[14px] bg-background shadow-[var(--v2-elevation-raised)]"
  >
    <div class="flex min-h-0 min-w-0 w-full flex-1 flex-col">
      <!-- top 插槽（顶部导航）+ children（页面内容） -->
    </div>
  </div>
</div>
```

带左侧导航 / 侧栏时，外层换成：

```html
<div class="flex h-dvh gap-2 overflow-hidden bg-[var(--v2-background-bg-deep)] p-2 max-md:flex-col max-md:gap-0 max-md:p-1">
  <!-- sidebar / nav -->
  <div data-dashboard-panel class="... rounded-t-[10px] rounded-b-[14px] bg-background ...">...</div>
</div>
```

对应的像素值：

- `p-2` / `px-2 pb-2` = **8px**（用户目测的“约 10px”）；
- 圆角：顶部 `10px`，底部 `14px`（iOS 字体环境下底部 18px）；
- `bg-[var(--v2-background-bg-deep)]` 在深色模式下是 `--v2-grey-1200`（最深的那层背景），面板 `bg-background` 是 `--v2-grey-1100`，所以看起来是“黑底 + 稍浅的灰面板”。

### 3. 顶部导航

`shell-*.js` 里顶部栏是一个自定义 `<header>`，高度类为 `h-12`（48px，约等于用户看到的 50px）：

```html
<header class="flex h-12 shrink-0 items-center gap-2 border-b-[0.5px] border-[color-mix(...)] ps-2.5 pe-2">
  <button ...>侧栏折叠图标</button>
  <nav data-funnel-section="breadcrumb" class="flex min-w-0 flex-1 items-center gap-2.5 ...">面包屑</nav>
  <div class="flex min-w-0 flex-1 items-center justify-end gap-2">
    <div data-top-nav class="flex min-w-0">组织切换器 / 账单 / 账户</div>
  </div>
</header>
```

- 组织切换器是 `select-v2` 触发器 + Kobalte Popover/Menu；账户菜单、HoverCard 等也都是自定义 `v2` 样式包在 Kobalte 原语外面。
- **不是** shadcn 的 `NavigationMenu`、`Menubar` 或 `Sidebar` 组件。

### 4. 另一种更贴近“导航栏在黑色背景上、下方独立圆角面板”的模板

`page-B1OHPBoL.js`（一个全屏预览 / artifact 页面）里还有一段布局，和“顶部一行在深色背景上、下面一整块圆角面板”更接近：

```html
<main class="fixed inset-0 flex h-svh flex-col bg-[var(--v2-background-bg-deep)] p-2 max-sm:p-0">
  <header class="flex min-h-12 flex-none items-center gap-3 px-3 max-sm:px-4">
    <h1 class="min-w-0 flex-1 truncate ...">标题</h1>
  </header>
  <div class="relative min-h-0 flex-1 overflow-hidden rounded-[10px] border border-[var(--v2-border-border-muted)] bg-[var(--v2-background-bg-base)] max-sm:rounded-none max-sm:border-x-0 max-sm:border-b-0">
    <!-- 内容 -->
  </div>
</main>
```

- 外层同样是 `bg-deep` + `p-2`（8px）；
- 顶部 `min-h-12`（48px）在深色背景上；
- 下方 `flex-1 rounded-[10px]` 面板：距左 / 右 / 下都是 8px，和顶部栏之间没有额外 margin（但视觉上被 header 高度隔开）；
- 这也是手写 Tailwind，不是现成组件库。

### 5. `/console/` 公共落地页（未登录时看到的首页）

- 用的是另一套自定义 CSS（`console-landing-*`、`console-home-*`），顶部是 `.console-landing-nav`，同样不是 shadcn。
- 所以无论指 `/console/` 落地页还是登录后的控制台，结论都是：**视觉语言接近 shadcn 的 neutral / inset 风格，但实现不是 shadcn**。

## 如果要在本项目里复刻

### 方案 A：只用 Tailwind + 现有 shadcn-vue 小组件（最接近“顶部导航 + 圆角面板”）

```vue
<template>
  <div class="bg-background flex h-dvh flex-col overflow-hidden px-2 pb-2">
    <header class="flex h-12 shrink-0 items-center gap-2 px-3">
      <Button variant="ghost" size="icon" aria-label="Toggle sidebar">…</Button>
      <Separator orientation="vertical" class="h-4" />
      <Breadcrumb>…</Breadcrumb>
      <div class="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="sm">…</Button>
        <ThemeToggle />
      </div>
    </header>
    <main class="bg-muted/30 min-h-0 flex-1 overflow-hidden rounded-[10px] border shadow-sm">
      <!-- 页面内容 -->
    </main>
  </div>
</template>
```

- 这里 `h-dvh`、`p-2`、`rounded-[10px]` 和 opencode 的尺寸一致；颜色换成项目语义 token（`bg-background` / `bg-muted` / `border-border`）即可自动适配浅深色。
- 顶部导航项用 `Button` + `DropdownMenu` + `Breadcrumb` + `Separator` 拼；弹层交互已有现成的 `DropdownMenu` / `Popover` / `Tooltip`。
- 本项目目前**没有安装** `navigation-menu` / `menubar` / `command`，不需要为了这个布局额外装；shadcn 官网的顶层导航也只是普通 `<nav>` + 按钮 / 下拉。

### 方案 B：官方 Sidebar 的 inset 变体（更像“应用外壳”）

- shadcn-vue 的 `Sidebar` 自带 `variant="inset"`：
  - `SidebarProvider` 提供状态与快捷键；
  - `<Sidebar variant="inset">` 让侧栏浮在背景上；
  - `SidebarInset` 负责主内容面板的 `md:m-2 md:rounded-xl md:shadow-sm`。
- 本项目 `src/blocks/sidebar-08` 就是官方 inset 布局示例（`SidebarProvider` + `<AppSidebar variant="inset">` + `SidebarInset`）；`sidebar-04` 是 floating 变体。
- 和 opencode 的差别：shadcn 的 inset 是**左侧栏 + 右侧内容面板**，opencode 的 `QC` 还可以是“无侧栏、顶部 top 插槽 + 整块圆角面板”；如果只要顶部导航，直接用方案 A 的 flex 外壳更直接。

## 后续如何复核

- 外部页面会更新：本次对应 console 应用资源 `index-CJdhfCtO.js` / `shell-COsSX8mE.js`、登录页 `/console/login`；如果文件名变了，重新抓取 HTML 里 `<script type="module">` 与 preload 列表即可。
- 关键搜索词：`data-dashboard-panel`、`rounded-t-[10px]`、`bg-[var(--v2-background-bg-deep)]`、`h-12`、`data-top-nav`、`[kobalte]`。
- 若要验证登录后的真实 DOM，需要自然人在浏览器里登录后提供截图 / Elements 面板信息；智能体没有账号，不宜猜测未验证的细节。
