import * as stylex from '@stylexjs/stylex';
import { colors } from '../../../styles/tokens.stylex';

export const labelStyles = stylex.create({
  label: {
    fontSize: '0.875rem',
    fontWeight: 500,
    lineHeight: 1,
  },
  required: {
    color: colors.destructive,
    marginLeft: '0.25rem',
  },
});
