import Themes from './themes.json'

export const useCodeTheme = defineStore('code-theme', () => {
  const colors: Record<string, string> = reactive(Themes.Default)

  const resetTheme = () => {
    Object.assign(colors, Themes.Default)
  }

  return { colors, resetTheme }
})
