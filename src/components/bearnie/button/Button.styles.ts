import * as stylex from '@stylexjs/stylex';
import { colors, radii } from '../../../styles/tokens.stylex';

export const buttonStyles = stylex.create({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap',
    fontWeight: 500,
    cursor: 'pointer',
    transitionProperty: 'color, background-color, border-color, text-decoration-color',
    transitionDuration: '150ms',
    transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
    outlineStyle: {
      default: null,
      ':focus-visible': 'none',
    },
    boxShadow: {
      default: null,
      ':focus-visible': `0 0 0 2px ${colors.background}, 0 0 0 4px ${colors.ring}`,
    },
    pointerEvents: {
      default: null,
      ':disabled': 'none',
    },
    opacity: {
      default: null,
      ':disabled': 0.5,
    },
  },
  // Variants
  variantDefault: {
    backgroundColor: {
      default: colors.primary,
      ':hover': `color-mix(in oklab, ${colors.primary} 90%, transparent)`,
    },
    color: colors.primaryForeground,
  },
  variantDestructive: {
    backgroundColor: {
      default: `color-mix(in oklab, ${colors.destructive} 10%, transparent)`,
      ':hover': `color-mix(in oklab, ${colors.destructive} 20%, transparent)`,
    },
    color: colors.destructiveForeground,
  },
  variantOutline: {
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: colors.input,
    backgroundColor: {
      default: colors.background,
      ':hover': colors.accent,
    },
    color: {
      default: colors.foreground,
      ':hover': colors.accentForeground,
    },
  },
  variantSecondary: {
    backgroundColor: {
      default: colors.secondary,
      ':hover': `color-mix(in oklab, ${colors.secondary} 80%, transparent)`,
    },
    color: colors.secondaryForeground,
  },
  variantGhost: {
    backgroundColor: {
      default: 'transparent',
      ':hover': colors.accent,
    },
    color: {
      default: colors.foreground,
      ':hover': colors.accentForeground,
    },
  },
  variantLink: {
    color: colors.primary,
    textUnderlineOffset: '4px',
    textDecoration: {
      default: 'none',
      ':hover': 'underline',
    },
  },
  variantSuccess: {
    backgroundColor: {
      default: `color-mix(in oklab, ${colors.success} 10%, transparent)`,
      ':hover': `color-mix(in oklab, ${colors.success} 20%, transparent)`,
    },
    color: colors.successForeground,
  },
  variantWarning: {
    backgroundColor: {
      default: `color-mix(in oklab, ${colors.warning} 10%, transparent)`,
      ':hover': `color-mix(in oklab, ${colors.warning} 20%, transparent)`,
    },
    color: colors.warningForeground,
  },
  variantInfo: {
    backgroundColor: {
      default: `color-mix(in oklab, ${colors.info} 10%, transparent)`,
      ':hover': `color-mix(in oklab, ${colors.info} 20%, transparent)`,
    },
    color: colors.infoForeground,
  },
  // Sizes
  sizeXs: {
    height: '1.75rem',
    paddingInline: '0.625rem',
    gap: '0.375rem',
    fontSize: '0.75rem',
    lineHeight: '1rem',
  },
  sizeSm: {
    height: '2rem',
    paddingInline: '0.75rem',
    gap: '0.375rem',
    fontSize: '0.75rem',
    lineHeight: '1rem',
  },
  sizeDefault: {
    height: '2.25rem',
    paddingInline: '1rem',
    gap: '0.5rem',
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
  },
  sizeLg: {
    height: '2.5rem',
    paddingInline: '1.5rem',
    gap: '0.625rem',
    fontSize: '1rem',
    lineHeight: '1.5rem',
  },
  sizeXl: {
    height: '2.75rem',
    paddingInline: '2rem',
    gap: '0.75rem',
    fontSize: '1.125rem',
    lineHeight: '1.75rem',
  },
  // Icon-only sizes
  iconXs: {
    width: '1.75rem',
    height: '1.75rem',
    fontSize: '0.75rem',
  },
  iconSm: {
    width: '2rem',
    height: '2rem',
    fontSize: '0.75rem',
  },
  iconDefault: {
    width: '2.25rem',
    height: '2.25rem',
    fontSize: '0.875rem',
  },
  iconLg: {
    width: '2.5rem',
    height: '2.5rem',
    fontSize: '1rem',
  },
  iconXl: {
    width: '2.75rem',
    height: '2.75rem',
    fontSize: '1.125rem',
  },
  // Radii
  radiusSm: {
    borderRadius: radii.sm,
  },
  radiusMd: {
    borderRadius: radii.md,
  },
  radiusLg: {
    borderRadius: radii.lg,
  },
  radiusFull: {
    borderRadius: radii.full,
  },
});
