// Identidade visual inicial do site (tema escuro, definido no AGENTS.md).
export const COLORS = {
  background: '#0f172a',
  surface: '#1e293b',
  border: '#334155',
  text: '#f8fafc',
  textMuted: '#cbd5e1',
  primary: '#38bdf8',
  primaryContrast: '#0f172a',
} as const

export const FONT_FAMILY = 'system-ui, sans-serif' as const

export const FONT_SIZES = {
  sm: '0.875rem',
  md: '1rem',
  lg: '1.25rem',
  xl: '2rem',
} as const

export const SPACING = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
} as const

export const RADII = {
  sm: '0.25rem',
  md: '0.5rem',
} as const

export const LAYOUT = {
  maxWidth: '64rem',
  textMaxWidth: '40rem',
} as const

export const BREAKPOINTS = {
  sm: '40rem',
} as const
