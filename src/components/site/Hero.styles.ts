import * as stylex from '@stylexjs/stylex';
import { colors } from '../../styles/tokens.stylex';

export const heroStyles = stylex.create({
  main: {
    marginInline: 'auto',
    display: 'flex',
    minHeight: '100vh',
    maxWidth: '72rem',
    flexDirection: 'column',
    justifyContent: 'center',
    paddingInline: {
      default: '1.5rem',
      '@media (min-width: 1024px)': '2rem',
    },
    paddingBlock: '5rem',
  },
  grid: {
    display: 'grid',
    alignItems: 'center',
    gap: '3rem',
    gridTemplateColumns: {
      default: '1fr',
      '@media (min-width: 1024px)': '1.2fr 0.8fr',
    },
  },
  section: {
    maxWidth: '48rem',
  },
  heading: {
    marginTop: '1.5rem',
    fontSize: {
      default: '3rem',
      '@media (min-width: 640px)': '4.5rem',
    },
    lineHeight: 1,
    fontWeight: 600,
    letterSpacing: '-0.025em',
    textWrap: 'balance',
  },
  lead: {
    marginTop: '1.75rem',
    maxWidth: '42rem',
    fontSize: '1.125rem',
    lineHeight: '2rem',
    color: colors.mutedForeground,
  },
  actions: {
    marginTop: '2.5rem',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  card: {
    backgroundColor: `color-mix(in oklab, ${colors.card} 70%, transparent)`,
    boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  },
  cardContent: {
    paddingTop: '1.5rem',
  },
  layerList: {
    display: 'grid',
    gap: '1rem',
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
  },
  layerTitle: {
    fontWeight: 500,
  },
  layerPath: {
    marginTop: '0.25rem',
    color: colors.mutedForeground,
  },
});
