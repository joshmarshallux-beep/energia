import theme from './index';

/**
 * The resolved theme object for JavaScript readers (token stories, shader
 * tints). There is one colour mode, so this is the same object everywhere;
 * stylesheets read the identical values from tokens.css.
 */
export function useTheme() {
  return theme;
}
