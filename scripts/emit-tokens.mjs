import { writeFileSync } from 'node:fs';
import { createTheme, textStyleResponsive } from '../src/theme/index.js';

function walk(value, path, out) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      walk(child, [...path, key], out);
    }
    return;
  }
  out.set(path.join('-'), String(value));
}

function block(selector, entries) {
  const lines = [...entries.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, value]) => `  --${name}: ${value};`);
  return `${selector} {\n${lines.join('\n')}\n}\n`;
}

const theme = createTheme();

const globalVars = new Map();
walk(theme.global, ['global'], globalVars);

const semanticVars = new Map();
walk(theme.semantic, ['semantic'], semanticVars);

const componentVars = new Map();
walk(theme.components, ['components'], componentVars);

const css = `/* Generated from src/theme. Re-run: node --import ./scripts/register-loader.mjs scripts/emit-tokens.mjs */\n\n${block(':root', new Map([...globalVars, ...semanticVars, ...componentVars]))}`;

// Text styles that change below a breakpoint. Widest breakpoint first, so a
// narrower one later in the file wins where both apply.
const responsive = Object.entries(textStyleResponsive)
  .sort(([a], [b]) => parseFloat(b) - parseFloat(a))
  .map(([breakpoint, styles]) => {
    const vars = new Map();
    walk(styles, ['semantic', 'textStyle'], vars);
    return `@media (max-width: ${breakpoint}) {\n${block(':root', vars).replace(/^/gm, '  ').trimEnd()}\n}\n`;
  })
  .join('\n');

const output = responsive ? `${css}\n${responsive}` : css;

writeFileSync(new URL('../src/theme/tokens.css', import.meta.url), output);
console.log(`wrote tokens.css (${globalVars.size} global, ${semanticVars.size} semantic, ${componentVars.size} component)`);
