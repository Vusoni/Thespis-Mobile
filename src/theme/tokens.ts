/**
 * Single source of truth for design tokens. Imported by both the Tailwind
 * preset and JS-only contexts (e.g. status-bar tint, native splash bg).
 *
 * Theme: dark + warm gold + Liquid Glass. See project_design_direction
 * memory. `paper`/`ink` names are kept from the Day-1 scaffold but
 * remapped — `paper` is now the dark canvas, `ink` is the off-white text.
 */

export const tokens = {
  colors: {
    paper: '#0D0D0D', // main background, near-black
    surface: '#161616', // cards, inputs, list items
    surface2: '#1F1F1F', // modals, sheets, elevated chrome
    line: '#2A2A2A', // borders, dividers
    ink: '#F5F0E8', // primary text, off-white
    inkMuted: '#9A9590', // secondary text, metadata
    inkSubtle: '#4A4845', // disabled / placeholder
    primary: '#C9A84C', // warm gold — CTAs and active states
    primaryMuted: '#8B6F2E', // pressed gold
    accent: '#C9A84C', // alias of primary for backward compat
    accentPressed: '#8B6F2E', // alias of primaryMuted
    danger: '#8B1A1A',
    success: '#2D6A4F',
  },
  fontFamily: {
    // Weight-specific keys so the matching Google Font asset is selected.
    // (RN does not resolve `fontFamily: 'Fraunces'` + `fontWeight: 700` to
    // a separately-loaded Fraunces_700Bold — the family name must match.)
    'fraunces-medium': ['Fraunces_500Medium'],
    'fraunces-semibold': ['Fraunces_600SemiBold'],
    'fraunces-bold': ['Fraunces_700Bold'],
    'inter-regular': ['Inter_400Regular'],
    'inter-medium': ['Inter_500Medium'],
    'inter-semibold': ['Inter_600SemiBold'],
    // Generic aliases — pick a sensible default weight.
    serif: ['Fraunces_500Medium'],
    sans: ['Inter_400Regular'],
  },
  fontSize: {
    micro: ['11px', { lineHeight: '14px', letterSpacing: '0.04em' }],
    caption: ['11px', { lineHeight: '16px' }],
    label: ['13px', { lineHeight: '18px' }],
    button: ['15px', { lineHeight: '20px' }],
    body: ['15px', { lineHeight: '22px' }],
    bodyLg: ['17px', { lineHeight: '24px' }],
    h3: ['20px', { lineHeight: '26px' }],
    title: ['22px', { lineHeight: '28px' }],
    h2: ['26px', { lineHeight: '32px' }],
    h1: ['34px', { lineHeight: '40px' }],
    hero: ['44px', { lineHeight: '50px', letterSpacing: '-0.01em' }],
    // Day-1 scale aliases — kept so unmigrated screens still compile.
    display: ['44px', { lineHeight: '50px', letterSpacing: '-0.01em' }],
    displayLg: ['56px', { lineHeight: '56px', letterSpacing: '-0.025em' }],
  },
  spacing: {
    px: '1px',
    0: '0',
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    // Numeric 8pt scale kept for compatibility with existing className usage.
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    7: '32px',
    8: '40px',
    9: '56px',
    10: '72px',
    11: '96px',
    12: '128px',
    card: '16px',
    edge: '20px',
  },
  radius: {
    none: '0',
    sm: '6px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '9999px',
  },
} as const;

/**
 * Liquid Glass material tokens. Not exposed through Tailwind — read from
 * components via `import { glass } from '@/theme/tokens'`.
 */
export const glass = {
  blurIntensity: 40,
  blurTint: 'dark' as const,
  borderColor: 'rgba(255,255,255,0.12)',
  fillColor: 'rgba(255,255,255,0.04)',
  fallbackBg: 'rgba(13,13,13,0.6)', // Android (no BlurView) + legibility floor
};

/**
 * Platform-aware shadow tokens. Applied via inline `style` since RN does
 * not surface these through className.
 */
export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  glow: {
    shadowColor: '#C9A84C',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
  },
};

export type Tokens = typeof tokens;
