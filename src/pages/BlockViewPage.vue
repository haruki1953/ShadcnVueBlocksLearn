<script setup lang="ts">
import type { Component } from 'vue'
import { computed, ref, shallowRef, watch } from 'vue'
import { ArrowLeft, LoaderCircle, RotateCcw, SearchX } from '@lucide/vue'
import { useRoute, useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import ThemeToggle from '@/components/blocks/ThemeToggle.vue'
import { getBlock } from '@/data/blocks'
import { blockPageLoaders } from '@/router/blockLoaders'

const route = useRoute()
const router = useRouter()
const blockName = computed(() => String(route.params.name ?? ''))
const meta = computed(() => getBlock(blockName.value))
const loader = computed<(() => Promise<{ default: Component }>) | undefined>(() => blockPageLoaders[blockName.value])

const page = shallowRef<Component | null>(null)
const loading = ref(false)
const loadError = ref<string | null>(null)
let loadToken = 0

async function loadPage(load: (() => Promise<{ default: Component }>) | undefined) {
  const token = ++loadToken
  page.value = null
  loadError.value = null
  loading.value = Boolean(load)
  if (!load)
    return
  try {
    const mod = await load()
    if (token !== loadToken)
      return
    page.value = mod.default
  }
  catch (error) {
    if (token !== loadToken)
      return
    loadError.value = error instanceof Error ? error.message : String(error)
  }
  finally {
    if (token === loadToken)
      loading.value = false
  }
}

watch(loader, loadPage, { immediate: true })

function retry() {
  void loadPage(loader.value)
}

/**
 * 返回入口墙：若上一条历史正是入口墙，则走 router.back() 以复用浏览器/Vue Router 的滚动位置恢复；
 * 否则（直接刷新或首次打开详情页）退回入口墙顶部。
 */
function backToIndex() {
  if (router.options.history.state.back === '/')
    router.back()
  else
    router.push('/')
}
</script>

<template>
  <div class="bg-background text-foreground relative min-h-svh">
    <!-- 已匹配到 block 且 loader 存在：整页直接渲染 block 本体，不套任何容器 -->
    <template v-if="meta && loader">
      <!-- pb-16 为底部居中的悬浮工具条留出滚动余量，避免它挡住页面最底部的分页等控件 -->
      <div v-if="page" class="pb-16">
        <component :is="page" />
      </div>

      <div v-else-if="loadError" class="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
        <div class="bg-muted/60 flex size-12 items-center justify-center rounded-2xl border border-border/70">
          <SearchX class="text-muted-foreground size-5" />
        </div>
        <div class="space-y-1.5">
          <h1 class="text-lg font-semibold tracking-tight">
            {{ meta.title }} 加载失败
          </h1>
          <p class="text-muted-foreground max-w-md text-sm leading-6">
            {{ loadError }}
          </p>
        </div>
        <div class="flex items-center gap-2">
          <Button variant="outline" size="sm" @click="retry">
            <RotateCcw class="size-3.5" />
            重新加载
          </Button>
          <Button size="sm" @click="backToIndex">
            <ArrowLeft class="size-3.5" />
            返回入口墙
          </Button>
        </div>
      </div>

      <div v-else class="flex min-h-svh items-center justify-center gap-2">
        <LoaderCircle class="text-muted-foreground size-4 animate-spin" />
        <span class="text-muted-foreground text-sm">正在加载 {{ meta.title }}…</span>
      </div>
    </template>

    <!-- 未知 name：不白屏，给明确的 404 兜底与返回入口 -->
    <div v-else class="flex min-h-svh flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <div class="bg-muted/60 flex size-14 items-center justify-center rounded-2xl border border-border/70">
        <SearchX class="text-muted-foreground size-6" />
      </div>
      <div class="space-y-2">
        <p class="text-muted-foreground font-mono text-[11px] tracking-[0.2em] uppercase">
          404 · Block not found
        </p>
        <h1 class="text-2xl font-semibold tracking-tight">
          没有找到「{{ blockName }}」这套 Block
        </h1>
        <p class="text-muted-foreground mx-auto max-w-md text-sm leading-6">
          请从入口墙挑选 34 套之一，或检查地址里的名称是否拼写正确。
        </p>
      </div>
      <div class="flex items-center gap-2">
        <Button @click="backToIndex">
          <ArrowLeft class="size-4" />
          返回入口墙
        </Button>
        <ThemeToggle />
      </div>
    </div>

    <!-- 预览悬浮工具条：只放返回入口与主题切换两个小按钮，尽量不遮挡 block 内容 -->
    <div
      v-if="meta && loader"
      class="bg-background/90 supports-[backdrop-filter]:bg-background/75 fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-border/80 p-1 shadow-lg backdrop-blur-md print:hidden"
      role="toolbar"
      aria-label="预览工具"
    >
      <Button
        variant="ghost"
        size="icon"
        class="size-8 rounded-full"
        :title="`返回入口墙（当前：${meta.title} · ${meta.name}）`"
        aria-label="返回全部 Blocks 入口墙"
        @click="backToIndex"
      >
        <ArrowLeft class="size-4" />
      </Button>
      <span class="bg-border mx-0.5 h-4 w-px" aria-hidden="true" />
      <ThemeToggle class="size-8 border-transparent bg-transparent shadow-none hover:bg-accent" />
    </div>
  </div>
</template>
