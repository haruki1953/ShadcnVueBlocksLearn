<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArrowUpRight,
  Blocks,
  Component as ComponentIcon,
  FileCode,
  Layers,
  LayoutDashboard,
  LogIn,
  Package,
  PanelLeft,
  ShieldCheck,
  UserPlus,
} from '@lucide/vue'
import { RouterLink } from 'vue-router'
import ThemeToggle from '@/components/blocks/ThemeToggle.vue'
import {
  BLOCK_TOTAL,
  GROUP_TOTAL,
  TOTAL_FILES,
  UI_COMPONENT_COUNT,
  blockGroups,
  type BlockGroupId,
} from '@/data/blocks'

const groupIcons: Record<BlockGroupId, Component> = {
  dashboard: LayoutDashboard,
  products: Package,
  login: LogIn,
  signup: UserPlus,
  otp: ShieldCheck,
  sidebar: PanelLeft,
}

const stats = [
  { label: '整页 Block', value: String(BLOCK_TOTAL), hint: '每套一个独立路由', icon: Blocks },
  { label: '布局分组', value: String(GROUP_TOTAL), hint: 'Dashboard → Sidebar', icon: Layers },
  { label: '源码文件', value: String(TOTAL_FILES), hint: 'page.vue + components/', icon: FileCode },
  { label: 'UI 组件', value: String(UI_COMPONENT_COUNT), hint: 'new-york-v4 registry', icon: ComponentIcon },
]
</script>

<template>
  <div class="bg-background text-foreground flex min-h-svh flex-col">
    <header class="bg-background/85 supports-[backdrop-filter]:bg-background/70 sticky top-0 z-40 border-b border-border/60 backdrop-blur">
      <div class="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <RouterLink to="/" class="flex min-w-0 items-center gap-2.5" aria-label="Blocks Gallery 入口墙顶部">
          <span class="bg-primary text-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-lg shadow-xs">
            <Blocks class="size-4" />
          </span>
          <span class="flex min-w-0 flex-col leading-tight">
            <span class="truncate text-sm font-semibold tracking-tight">Blocks Gallery</span>
            <span class="text-muted-foreground hidden truncate font-mono text-[10px] sm:block">shadcn-vue · new-york-v4</span>
          </span>
        </RouterLink>
        <div class="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <span class="text-muted-foreground hidden items-center gap-1.5 text-xs md:inline-flex">
            <span class="bg-foreground size-1.5 rounded-full" />
            {{ BLOCK_TOTAL }} 套已就绪
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>

    <main class="flex-1">
      <section class="relative overflow-hidden border-b border-border/70">
        <div class="blocks-wall-grid pointer-events-none absolute inset-0 opacity-70 dark:opacity-50" aria-hidden="true" />
        <div class="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" aria-hidden="true" />
        <div class="relative mx-auto w-full max-w-7xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
          <div class="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div class="min-w-0 max-w-2xl">
              <div class="bg-background/80 text-muted-foreground inline-flex items-center gap-2 rounded-full border border-border/80 px-3 py-1 text-xs shadow-xs backdrop-blur">
                <span class="bg-foreground size-1.5 rounded-full" />
                shadcn-vue
                <span class="text-border">/</span>
                <span class="text-foreground font-mono">new-york-v4</span>
                <span class="text-border">/</span>
                blocks
              </div>
              <h1 class="mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                整页 Block 陈列馆
              </h1>
              <p class="text-muted-foreground mt-5 max-w-2xl text-base leading-7 text-pretty sm:text-lg sm:leading-8">
                把 shadcn-vue 官网 34 套 <span class="text-foreground font-medium">new-york-v4</span> 整页布局原样搬进本地：仪表盘、数据表、登录 / 注册 / OTP 表单，以及 17 种侧栏布局。点开任意一套，直接看真实页面与交互。
              </p>
            </div>

            <dl class="grid w-full shrink-0 grid-cols-2 gap-3 sm:max-w-xl lg:w-[420px]">
              <div
                v-for="stat in stats"
                :key="stat.label"
                class="bg-card/90 rounded-xl border border-border/80 p-4 shadow-xs backdrop-blur"
              >
                <dt class="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
                  <component :is="stat.icon" class="size-3.5" />
                  {{ stat.label }}
                </dt>
                <dd class="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
                  {{ stat.value }}
                </dd>
                <dd class="text-muted-foreground mt-0.5 truncate font-mono text-[10px]">
                  {{ stat.hint }}
                </dd>
              </div>
            </dl>
          </div>

          <nav class="relative mt-10 flex flex-wrap items-center gap-2" aria-label="分组跳转">
            <span class="text-muted-foreground mr-1 hidden font-mono text-[11px] tracking-wider uppercase sm:inline">Jump to</span>
            <a
              v-for="group in blockGroups"
              :key="group.id"
              :href="`#${group.id}`"
              class="bg-background/80 hover:bg-accent hover:border-foreground/20 inline-flex items-center gap-1.5 rounded-full border border-border/80 px-3 py-1.5 text-xs font-medium shadow-xs backdrop-blur transition-colors"
            >
              <component :is="groupIcons[group.id]" class="text-muted-foreground size-3.5" />
              {{ group.title }}
              <span class="text-muted-foreground font-mono text-[10px]">{{ group.blocks.length }}</span>
            </a>
          </nav>
        </div>
      </section>

      <div class="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section
          v-for="group in blockGroups"
          :id="group.id"
          :key="group.id"
          class="scroll-mt-20 [&+&]:mt-16 sm:[&+&]:mt-20"
        >
          <header class="flex flex-col gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div class="flex min-w-0 items-start gap-4">
              <div class="bg-muted/60 flex size-10 shrink-0 items-center justify-center rounded-xl border border-border/70">
                <component :is="groupIcons[group.id]" class="size-[18px]" />
              </div>
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <h2 class="text-xl font-semibold tracking-tight sm:text-2xl">
                    {{ group.title }}
                  </h2>
                  <span class="text-muted-foreground font-mono text-xs">{{ group.subtitle }}</span>
                  <span class="bg-secondary text-secondary-foreground rounded-full px-2 py-0.5 font-mono text-[11px]">
                    {{ group.blocks.length }} 套
                  </span>
                </div>
                <p class="text-muted-foreground mt-1.5 max-w-2xl text-sm leading-6">
                  {{ group.description }}
                </p>
              </div>
            </div>
            <div class="text-muted-foreground flex shrink-0 items-center gap-2 font-mono text-xs">
              <span>{{ group.code }}</span>
              <span class="bg-border h-px w-8" />
              <span>06</span>
            </div>
          </header>

          <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            <RouterLink
              v-for="block in group.blocks"
              :key="block.name"
              :to="{ name: 'block-view', params: { name: block.name } }"
              :aria-label="`打开 ${block.title} 预览`"
              class="group bg-card text-card-foreground hover:border-foreground/20 relative flex h-full min-w-0 flex-col rounded-xl border border-border/80 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <div class="flex items-center justify-between gap-3">
                <span class="text-muted-foreground inline-flex items-center gap-1.5 font-mono text-[11px]">
                  <FileCode class="size-3.5" />
                  {{ block.fileCount }} 个文件
                </span>
                <span class="text-muted-foreground group-hover:bg-foreground group-hover:text-background flex size-7 items-center justify-center rounded-full border border-border/70 bg-background transition-colors group-hover:border-foreground/20">
                  <ArrowUpRight class="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div class="mt-4 flex-1">
                <div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 class="text-base font-semibold tracking-tight">
                    {{ block.title }}
                  </h3>
                  <span class="text-muted-foreground font-mono text-xs">{{ block.name }}</span>
                </div>
                <p class="text-muted-foreground mt-2 text-sm leading-6">
                  {{ block.description }}
                </p>
              </div>

              <div class="mt-auto flex flex-wrap gap-1.5 pt-5">
                <span
                  v-for="component in block.components.slice(0, 4)"
                  :key="component"
                  class="bg-muted/50 text-muted-foreground rounded-md border border-border/70 px-1.5 py-0.5 font-mono text-[10px]"
                >
                  {{ component }}
                </span>
                <span
                  v-if="block.components.length > 4"
                  class="text-muted-foreground px-1.5 py-0.5 font-mono text-[10px]"
                >
                  +{{ block.components.length - 4 }}
                </span>
              </div>
            </RouterLink>
          </div>
        </section>
      </div>
    </main>

    <footer class="border-t border-border/60">
      <div class="text-muted-foreground mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-8 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>数据来源：shadcn-vue 官方 <span class="text-foreground/80 font-mono">new-york-v4</span> registry 快照 · 仅本地陈列与学习使用。</p>
        <p class="font-mono">{{ BLOCK_TOTAL }} blocks · {{ GROUP_TOTAL }} groups · {{ TOTAL_FILES }} files</p>
      </div>
    </footer>
  </div>
</template>
