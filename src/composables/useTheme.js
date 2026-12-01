import { ref, computed, readonly } from 'vue'

const STORAGE_KEY = 'amykode-theme'
const THEMES = ['light', 'dark']
const META_COLORS = { dark: '#080F1A', light: '#F8FAFC' }

// Estado compartido entre todas las instancias del composable
const theme = ref('dark')
let initialized = false
let transitionTimer

function readStoredTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return THEMES.includes(value) ? value : null
  } catch {
    return null
  }
}

function storeTheme(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    /* almacenamiento no disponible (modo privado, etc.) */
  }
}

function getSystemTheme() {
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function applyTheme(value, { animate = false } = {}) {
  const root = document.documentElement

  if (animate) {
    root.classList.add('theme-transition')
    window.clearTimeout(transitionTimer)
    transitionTimer = window.setTimeout(() => root.classList.remove('theme-transition'), 400)
  }

  root.setAttribute('data-theme', value)
  root.style.colorScheme = value
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[value])
}

function init() {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  theme.value = readStoredTheme() ?? getSystemTheme()
  applyTheme(theme.value)

  // Sigue al sistema operativo mientras el usuario no haya elegido manualmente
  window.matchMedia?.('(prefers-color-scheme: light)').addEventListener('change', (event) => {
    if (readStoredTheme()) return
    theme.value = event.matches ? 'light' : 'dark'
    applyTheme(theme.value, { animate: true })
  })
}

/**
 * Sistema de temas de Amykode.
 * - Detecta la preferencia del sistema operativo.
 * - Persiste la elección manual en localStorage.
 * - Aplica `data-theme` en <html> para que las variables CSS cambien.
 */
export function useTheme() {
  init()

  const isDark = computed(() => theme.value === 'dark')

  function setTheme(value) {
    if (!THEMES.includes(value)) return
    theme.value = value
    storeTheme(value)
    applyTheme(value, { animate: true })
  }

  function toggleTheme() {
    setTheme(isDark.value ? 'light' : 'dark')
  }

  return {
    theme: readonly(theme),
    isDark,
    setTheme,
    toggleTheme,
  }
}
