import type { Component } from 'vue'

type BlockPageModule = { default: Component }

// 用 glob 生成 name -> 懒加载函数映射，避免把 34 套 block 全部打进首屏。
const modules = import.meta.glob('../blocks/*/page.vue') as Record<string, () => Promise<BlockPageModule>>

export const blockPageLoaders: Record<string, () => Promise<BlockPageModule>> = {}

for (const [file, loader] of Object.entries(modules)) {
  const match = file.match(/\/blocks\/([^/]+)\/page\.vue$/)
  if (match?.[1])
    blockPageLoaders[match[1]] = loader
}

export const loadedBlockNames = Object.keys(blockPageLoaders)
