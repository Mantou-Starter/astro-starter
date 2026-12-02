import * as stylex from '@stylexjs/stylex';
import type { StyleXStyles } from '@stylexjs/stylex';
import { clsx, type ClassValue } from 'clsx';

export type StyleProp = StyleXStyles | null | undefined | false;

/**
 * Bridge StyleX compiled styles to Astro HTML attributes (`class` + `style`).
 */
export function sx(
  styles: StyleProp | readonly StyleProp[],
  extraClass?: ClassValue,
): { class?: string; style?: string } {
  const list = Array.isArray(styles) ? styles : [styles];
  const attrs = (stylex.attrs as (...args: readonly StyleProp[]) => {
    class?: string;
    style?: string;
  })(...list);
  const mergedClass = clsx(attrs.class, extraClass);

  return {
    ...(mergedClass ? { class: mergedClass } : {}),
    ...(attrs.style ? { style: attrs.style } : {}),
  };
}
