export function useTheme() {
  const isDark = useState('theme-dark', () => true)

  const applyTheme = (dark: boolean) => {
    isDark.value = dark
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', dark)
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    }
  }

  const toggleTheme = () => applyTheme(!isDark.value)

  const initTheme = () => {
    if (!import.meta.client) return

    const saved = localStorage.getItem('theme')
    applyTheme(saved ? saved === 'dark' : true)
  }

  return { isDark, toggleTheme, initTheme, applyTheme }
}