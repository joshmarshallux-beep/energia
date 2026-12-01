import { global } from './global';
import { semantic, textStyleResponsive } from './semantic';
import { createComponents } from './components';
import { motion } from './motion';

/**
 * Builds the theme object for JavaScript readers (token stories, shader tints).
 * CSS reads the same values as custom properties in tokens.css:
 *
 *   theme.semantic.colors.state.focusRing
 *   var(--semantic-colors-state-focusRing)
 */
export function createTheme() {
  return {
    global,
    semantic,
    components: createComponents(semantic),
    motion,
    textStyleResponsive,
  };
}

export { global, semantic, textStyleResponsive, createComponents, motion };

const theme = createTheme();
export default theme;
