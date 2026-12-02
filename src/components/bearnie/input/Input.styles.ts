import * as stylex from '@stylexjs/stylex';
import { colors, radii } from '../../../styles/tokens.stylex';

export const inputStyles = stylex.create({
  input: {
    display: 'block',
    width: '100%',
    height: '2.25rem',
    paddingInline: '1rem',
    paddingBlock: '0.5rem',
    fontSize: '0.875rem',
    lineHeight: 1.25,
    verticalAlign: 'middle',
    backgroundColor: {
      default: 'transparent',
      ':disabled': `color-mix(in oklab, ${colors.input} 50%, transparent)`,
    },
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: {
      default: colors.input,
      ':focus': colors.primary,
    },
    borderRadius: radii.md,
    transitionProperty: 'color, background-color, border-color, box-shadow',
    transitionDuration: '300ms',
    transitionTimingFunction: 'ease-in-out',
    zIndex: {
      default: null,
      ':focus': 10,
    },
    outlineStyle: {
      default: null,
      ':focus': 'none',
    },
    boxShadow: {
      default: null,
      ':focus': `0 0 0 3px color-mix(in oklab, ${colors.primary} 5%, transparent)`,
    },
    pointerEvents: {
      default: null,
      ':disabled': 'none',
    },
    cursor: {
      default: null,
      ':disabled': 'not-allowed',
    },
    opacity: {
      default: null,
      ':disabled': 0.5,
    },
    '::placeholder': {
      color: colors.mutedForeground,
    },
  },
});
