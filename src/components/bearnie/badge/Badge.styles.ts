import * as stylex from '@stylexjs/stylex';
import { colors, radii } from '../../../styles/tokens.stylex';

export const badgeStyles = stylex.create({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.25rem',
    borderRadius: radii.sm,
    paddingInline: '0.625rem',
    paddingBlock: '0.125rem',
    fontSize: '0.75rem',
    lineHeight: '1rem',
    fontWeight: 500,
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
    transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
    outlineStyle: {
      default: null,
      ':focus': 'none',
    },
    boxShadow: {
      default: null,
      ':focus': `0 0 0 2px ${colors.background}, 0 0 0 4px ${colors.ring}`,
    },
  },
  default: {
    backgroundColor: {
      default: colors.primary,
      ':hover': `color-mix(in oklab, ${colors.primary} 80%, transparent)`,
    },
    color: colors.primaryForeground,
  },
  secondary: {
    backgroundColor: {
      default: colors.secondary,
      ':hover': `color-mix(in oklab, ${colors.secondary} 80%, transparent)`,
    },
    color: colors.secondaryForeground,
  },
  destructive: {
    backgroundColor: {
      default: `color-mix(in oklab, ${colors.destructive} 10%, transparent)`,
      ':hover': `color-mix(in oklab, ${colors.destructive} 20%, transparent)`,
    },
    color: colors.destructiveForeground,
  },
  outline: {
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: colors.input,
    backgroundColor: {
      default: 'transparent',
      ':hover': colors.accent,
    },
    color: {
      default: colors.foreground,
      ':hover': colors.accentForeground,
    },
  },
  success: {
    backgroundColor: {
      default: `color-mix(in oklab, ${colors.success} 10%, transparent)`,
      ':hover': `color-mix(in oklab, ${colors.success} 20%, transparent)`,
    },
    color: colors.successForeground,
  },
  warning: {
    backgroundColor: {
      default: `color-mix(in oklab, ${colors.warning} 10%, transparent)`,
      ':hover': `color-mix(in oklab, ${colors.warning} 20%, transparent)`,
    },
    color: colors.warningForeground,
  },
  info: {
    backgroundColor: {
      default: `color-mix(in oklab, ${colors.info} 10%, transparent)`,
      ':hover': `color-mix(in oklab, ${colors.info} 20%, transparent)`,
    },
    color: colors.infoForeground,
  },
});
