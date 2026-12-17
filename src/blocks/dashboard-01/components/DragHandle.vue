<script setup lang="ts">
import { GripVertical } from "@lucide/vue"
import { useSortableContext } from "dnd-kit-vue"
import { Button } from "@/components/ui/button"

// 本地适配：官方解构了未使用的 sortable，严格 noUnusedLocals 下只保留 handleRef
const { handleRef } = useSortableContext()
</script>

<template>
  <Button
    :ref="handleRef"
    variant="ghost"
    size="icon"
    class="text-muted-foreground size-7 hover:bg-transparent"
  >
    <GripVertical class="text-muted-foreground size-3" />
    <span class="sr-only">Drag to reorder</span>
  </Button>
</template>
