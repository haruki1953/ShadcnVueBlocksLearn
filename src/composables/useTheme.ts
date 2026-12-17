import { useDark, useToggle } from '@vueuse/core'

/**
 * 全站共用主题开关：.dark 挂在 <html> 上，偏好写入 localStorage。
 * 入口墙与预览页都用这个 composable，保证 storageKey 一致。
 */
export function useTheme() {
  const isDark = useDark({
    storageKey: 'shadcn-blocks-theme',
    initialValue: 'light',
  })
  const toggleDark = useToggle(isDark)

  return { isDark, toggleDark }
}
