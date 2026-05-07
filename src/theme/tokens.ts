/**
 * Single source of truth for design tokens. Imported by both the Tailwind
 * preset and JS-only contexts (e.g. status-bar tint, native splash bg).
 */

export const tokens = {
  colors: {
    // surfaces
    paper: '#FAF7F2', // warm off-white, default light bg
    ink: '#0B0B0C', // near-black, default dark bg + body text on paper
    surface: '#15151A', // raised surface in dark mode
    line: '#E4DFD6', // hairline on paper
    lineDark: '#1F1F26', // hairline on ink
    // ink scale (text on paper)
    inkMuted: '#5A564E',
    inkSubtle: '#8A867D',
    // ink scale (text on ink)
    paperMuted: '#A8A39A',
    paperSubtle: '#6E6A62',
    // accent — modern editorial vermilion
    accent: '#FF4D2E',
    accentPressed: '#E8431F',
    // status
    danger: '#D7263D',
    success: '#2F9E44',
  },
  fontFamily: {
    serif: ['Fraunces', 'serif'],
    sans: ['Inter', 'system-ui', 'sans-serif'],
  },
  fontSize: {
    // editorial scale — type as the design
    micro: ['11px', { lineHeight: '14px', letterSpacing: '0.04em' }],
    caption: ['13px', { lineHeight: '18px' }],
    body: ['16px', { lineHeight: '24px' }],
    bodyLg: ['18px', { lineHeight: '28px' }],
    title: ['22px', { lineHeight: '28px' }],
    h2: ['28px', { lineHeight: '34px' }],
    h1: ['36px', { lineHeight: '40px' }],
    display: ['44px', { lineHeight: '46px', letterSpacing: '-0.02em' }],
    displayLg: ['56px', { lineHeight: '56px', letterSpacing: '-0.025em' }],
  },
  spacing: {
    px: '1px',
    0: '0',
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
    card: '24px', // canonical card padding
    edge: '20px', // screen-edge gutter
  },
  radius: {
    none: '0',
    sm: '4px',
    md: '8px',
    lg: '14px',
    xl: '20px',
    full: '999px',
  },
} as const;

export type Tokens = typeof tokens;
