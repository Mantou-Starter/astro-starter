import * as stylex from '@stylexjs/stylex';
import { colors, radii } from '../../../styles/tokens.stylex';

export const cardStyles = stylex.create({
  root: {
    borderRadius: radii.lg,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: colors.border,
    backgroundColor: colors.card,
    color: colors.cardForeground,
  },
  header: {
    display: 'grid',
    gridAutoRows: 'min-content',
    gridTemplateRows: 'auto auto',
    alignItems: 'start',
    gap: '0.375rem',
    paddingTop: '1.5rem',
    paddingRight: '1.5rem',
    paddingBottom: '1.5rem',
    paddingLeft: '1.5rem',
  },
  title: {
    lineHeight: 1,
    fontWeight: 600,
  },
  description: {
    color: colors.mutedForeground,
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
  },
  action: {
    gridColumnStart: 2,
    gridRow: '1 / span 2',
    alignSelf: 'start',
    justifySelf: 'end',
  },
  content: {
    paddingTop: 0,
    paddingRight: '1.5rem',
    paddingBottom: '1.5rem',
    paddingLeft: '1.5rem',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    paddingTop: 0,
    paddingRight: '1.5rem',
    paddingBottom: '1.5rem',
    paddingLeft: '1.5rem',
  },
});
