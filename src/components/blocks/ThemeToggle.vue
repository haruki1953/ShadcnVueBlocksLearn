<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleDark } = useTheme()

const label = () => (isDark.value ? '切换到浅色模式' : '切换到深色模式')
</script>

<template>
  <Button
    type="button"
    variant="outline"
    size="icon"
    class="size-8 rounded-full bg-background/80 shadow-xs backdrop-blur"
    :aria-label="label()"
    :title="label()"
    :aria-pressed="isDark"
    @click="toggleDark()"
  >
    <Sun v-if="isDark" class="size-4" />
    <Moon v-else class="size-4" />
  </Button>
</template>
