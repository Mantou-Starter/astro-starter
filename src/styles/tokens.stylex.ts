import * as stylex from '@stylexjs/stylex';

export const colors = stylex.defineVars({
  background: 'oklch(1 0 0)',
  foreground: 'oklch(0.145 0 0)',
  card: 'oklch(1 0 0)',
  cardForeground: 'oklch(0.145 0 0)',
  popover: 'oklch(1 0 0)',
  popoverForeground: 'oklch(0.145 0 0)',
  primary: 'oklch(0.205 0 0)',
  primaryForeground: 'oklch(0.985 0 0)',
  secondary: 'oklch(0.97 0 0)',
  secondaryForeground: 'oklch(0.205 0 0)',
  muted: 'oklch(0.97 0 0)',
  mutedForeground: 'oklch(0.556 0 0)',
  accent: 'oklch(0.97 0 0)',
  accentForeground: 'oklch(0.205 0 0)',
  destructive: 'oklch(0.577 0.245 27.325)',
  destructiveForeground: 'oklch(0.577 0.245 27.325)',
  success: 'oklch(0.564 0.168 143.8)',
  successForeground: 'oklch(0.564 0.168 143.8)',
  warning: 'oklch(0.681 0.15 59.0)',
  warningForeground: 'oklch(0.681 0.15 59.0)',
  info: 'oklch(0.609 0.202 257.2)',
  infoForeground: 'oklch(0.609 0.202 257.2)',
  border: 'oklch(0.922 0 0)',
  input: 'oklch(0.922 0 0)',
  ring: 'oklch(0.708 0 0)',
  overlay: 'oklch(0 0 0)',
  surface: 'oklch(1 0 0)',
  canvas: 'oklch(0.97 0 0)',
});

export const fonts = stylex.defineVars({
  sans: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
});

export const radii = stylex.defineVars({
  sm: 'calc(0.625rem - 4px)',
  md: 'calc(0.625rem - 2px)',
  lg: '0.625rem',
  xl: 'calc(0.625rem + 4px)',
  xxl: 'calc(0.625rem + 8px)',
  full: '9999px',
});
