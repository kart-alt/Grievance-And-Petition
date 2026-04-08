/**
 * Design Tokens - Color, Typography, Spacing
 * Matches high-end SaaS design (Linear + Stripe + Vercel)
 */

export const colors = {
  // Primary backgrounds
  background: '#0F172A',      // Deep slate
  surface: '#1E293B',          // Card bg
  surfaceElevated: '#334155',  // Modal / drawer
  surfaceHover: '#475569',     // On hover

  // Borders & dividers
  border: '#64748B',           // Subtle dividers
  borderLight: '#94A3B8',      // Lighter dividers

  // Accents
  accentPrimary: '#10B981',    // Emerald - CTAs, highlights
  accentSecondary: '#3B82F6',  // Blue - links, info
  accentTertiary: '#14B8A6',   // Teal - secondary actions

  // Status colors
  success: '#10B981',          // Green
  danger: '#EF4444',           // Red
  warning: '#F97316',          // Orange
  info: '#3B82F6',             // Blue

  // Text colors
  textPrimary: '#F1F5F9',      // Almost white
  textSecondary: '#94A3B8',    // Muted slate
  textMuted: '#475569',        // Disabled/hint
  textInverse: '#0F172A',      // Inverse (on light bg)

  // Semantic
  positive: '#10B981',
  negative: '#EF4444',
  neutral: '#6B7280',
  attention: '#14B8A6',
};

export const typography = {
  // Font families
  fontFamily: {
    primary: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"JetBrains Mono", "Courier New", monospace',
  },

  // Font sizes
  fontSize: {
    xs: '11px',
    sm: '12px',
    base: '14px',
    md: '16px',
    lg: '18px',
    xl: '24px',
    '2xl': '32px',
  },

  // Font weights
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.6,
  },

  // Letter spacing
  letterSpacing: {
    tight: '-0.5px',
    normal: '0px',
    wide: '0.8px',
  },
};

export const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
};

export const borderRadius = {
  none: '0px',
  sm: '4px',
  md: '6px',
  lg: '10px',
  xl: '16px',
  full: '9999px',
};

export const shadows = {
  none: 'none',
  xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
};

export const transitions = {
  fast: '150ms ease-in-out',
  base: '200ms ease-in-out',
  slow: '300ms ease-in-out',
};

export const zIndex = {
  hide: -1,
  auto: 'auto',
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  backdrop: 1040,
  offcanvas: 1050,
  modal: 1060,
  popover: 1070,
  tooltip: 1080,
};
