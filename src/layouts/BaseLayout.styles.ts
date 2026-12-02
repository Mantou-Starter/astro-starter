import * as stylex from '@stylexjs/stylex';
import { colors, fonts } from '../styles/tokens.stylex';

export const baseLayoutStyles = stylex.create({
  body: {
    minHeight: '100vh',
    backgroundColor: colors.background,
    color: colors.foreground,
    fontFamily: fonts.sans,
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
  },
});
