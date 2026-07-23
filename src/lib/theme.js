export const LIGHT_COLORS = {
  ink: '#ffffff',
  surface: '#ffffff',
  surface2: '#fafafa',
  line: '#e2e2e2',
  paper: '#111111',
  paperDim: '#8f8f8f',
  gold: '#ff2e2e',
  goldDim: '#d31f1f',
  income: '#2f8f4e',
  expense: '#ff2e2e',
}

export const DARK_COLORS = {
  ink: '#000000',
  surface: '#000000',
  surface2: '#0c0c0c',
  line: '#262626',
  paper: '#f2f2f2',
  paperDim: '#7a7a7a',
  gold: '#ff453a',
  goldDim: '#ff8078',
  income: '#5fd67f',
  expense: '#ff453a',
}

export function getColors(theme) {
  return theme === 'dark' ? DARK_COLORS : LIGHT_COLORS
}

const THEME_KEY = 'buku-kas:theme'

export function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // storage unavailable — theme still applies for this session
  }
}

// Backwards-compatible export for any code that still imports COLORS directly.
export const COLORS = LIGHT_COLORS
