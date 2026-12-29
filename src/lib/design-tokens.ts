/**
 * Centralized design tokens for MCS GROUP Corporate Website.
 * Shared across MCS Group, MCS Engineering, and MCS Ceylon Travels themes.
 */

export const DESIGN_TOKENS = {
  colors: {
    group: {
      primaryBlue: '#274A9B',
      deepNavy: '#142747',
      orangeAccent: '#F15A24',
      white: '#FFFFFF',
      lightBackground: '#F5F7FB',
      darkText: '#19263A',
      secondaryGrey: '#667085',
      borderSubtle: '#E2E8F0',
    },
    engineering: {
      primary: '#274A9B',
      navy: '#142747',
      accent: '#F15A24',
      surface: '#F5F7FB',
      slate: '#334155',
    },
    travels: {
      oceanBlue: '#0F4C81',
      tropicalTeal: '#0D9488',
      naturalGreen: '#15803D',
      warmSand: '#F7F1E5',
      warmSandBorder: '#E6D5B8',
      white: '#FFFFFF',
    },
    vitanature: {
      leafGreen: '#2E7D32',
      forestGreen: '#174D32',
      naturalCream: '#FFF8E8',
      goldenYellow: '#E5B847',
      freshGreen: '#79A94B',
      warmBeige: '#E9DDC7',
      darkText: '#233126',
      lightBackground: '#F7F9F2',
    },
    semantic: {
      success: '#15803D',
      warning: '#D97706',
      danger: '#DC2626',
      info: '#274A9B',
    },
  },
  typography: {
    fontSans: '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
    fontDisplay: '"Plus Jakarta Sans Variable", "Inter Variable", ui-sans-serif, system-ui, sans-serif',
    fontMono: 'ui-monospace, monospace',
  },
  layout: {
    containerMaxWidth: '1280px',
    headerHeight: '80px',
  },
  radii: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    full: '9999px',
  },
  shadows: {
    card: '0 4px 20px -2px rgba(20, 39, 71, 0.06), 0 2px 6px -1px rgba(20, 39, 71, 0.04)',
    cardHover: '0 20px 35px -8px rgba(20, 39, 71, 0.12), 0 8px 16px -4px rgba(20, 39, 71, 0.06)',
    elevated: '0 25px 50px -12px rgba(20, 39, 71, 0.18)',
  },
  animation: {
    fastMs: 180,
    normalMs: 300,
    slowMs: 500,
    easeOut: [0.22, 1, 0.36, 1] as const,
  },
  breakpoints: {
    xs: 360,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },
} as const;
