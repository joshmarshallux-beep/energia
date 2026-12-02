# Theming System

## Overview

Styling uses **SCSS modules** and CSS variables, driven by a three-layer token system that mirrors a Figma variable hierarchy: **global → semantic → component**. `src/theme/tokens.css` is generated from those JS tokens. There is one colour mode, light, matching the One Account UAT site.

The guiding rule of this library:

> **A component never hardcodes a value, and never reaches past its layer.**
> Re-branding the entire library is an edit to `semantic.js`. Changing density or shape is an edit to `components.js`. Neither requires touching a component stylesheet. Regenerate `tokens.css` after either edit.

## Architecture

```
Figma variable collections
       ↓
src/theme/global.js          Layer 1 — raw primitives
       ↓
src/theme/semantic.js        Layer 2 — purpose: colour roles and text styles
       ↓
src/theme/components.js      Layer 3 — per-component geometry
       ↓
src/theme/_mixins.scss       Shared treatments, including the hover state and glass
src/theme/motion.js          Curves, durations, gestures, amplitudes
       ↓
src/theme/index.js           createTheme() resolves the JS object
       ↓
src/theme/tokens.css         The same values as CSS variables (generated)
src/theme/globals.css        Reset and document defaults
       ↓
src/app/layout.js            Imports the CSS
```

Motion and the glass material are part of the same token system but large
enough to document separately — see **MOTION.md**.

## Layer 1 — Global tokens (`global.js`)

Raw values with no meaning attached: colour ramps, the Energia fonts, font sizes and weights, spacing, radii, border widths, control heights, shadows, motion, z-index and opacities.

```javascript
export const global = {
  colors: {
    brand500: '#3B82F6',
    neutral200: '#E4E4E7',
    /* ...full ramps for neutral, brand, green, amber, red */
  },
  spacing: { xs: '0.25rem', sm: '0.5rem', md: '0.75rem', lg: '1rem', /* ... */ },
  sizes: { control: { sm: '2rem', md: '2.5rem', lg: '3rem' } },
  /* ... */
};
```

**To rebrand, change the `brand` ramp.** Everything downstream follows.

`sizes.control` is what keeps Button, Input, Select and SearchBar the same height when placed on one row.

## Layer 2 — Semantic tokens (`semantic.js`)

Maps primitives to *roles*. This is the layer components actually read.

It exports one object, the library's single (light) colour mode:

```javascript
export const semantic = light;
```

It contains the Energia roles taken from UAT (`background`, `surface`, `text`, `button`, `input` and the rest), the text styles (`textStyle`, see below), and the library's general roles:

| Group | Purpose |
|-------|---------|
| `colors.background` | canvas, subtle, sunken, raised, overlay, inverse, scrim |
| `colors.text` | primary, secondary, muted, placeholder, disabled, inverse, onAccent, link |
| `colors.border` | subtle, default, strong, inverse |
| `colors.accent` | the brand: subtle, muted, border, default, hover, active, text, onAccent |
| `colors.feedback` | info / success / warning / danger / neutral, each with the same 5 slots |
| **`colors.state`** | **the shared interaction tokens — see below** |
| `colors.glass` | translucent surface, inner highlight and shade for frosted panes |
| `colors.dispersion` | decorative accents for backdrops behind glass — never interactive states |
| `shadows` | elevation set |
| `motion` | CSS transitions |

### The `textStyle` group

The library's one type scale, taken from the One Account UAT site, which is the source of truth. There is no other set of type roles: every component, the page body and the showcase read these.

- **Display and headings** in Locator-Bold: `display`, `heading-1` to `heading-6`. Heading numbers run by size, so UAT `h5` is `heading-6` and alert titles are `heading-5`.
- **Titles** have no styles of their own. Alert titles use `heading-5`, block section titles `heading-2`, modal and drawer titles `heading-4`, card titles `body-large-bold` and card headers `body-paragraph-bold`.
- **Body** in Nunito: `body-large`, `body-paragraph`, `body`, `body-small` (also alert messages and breadcrumbs), plus bold versions `body-large-bold`, `body-paragraph-bold`, `body-bold`, `body-small-bold`.
- **Forms**: `label`, `input`, `option`, `error`.
- **Navigation and controls**: `nav`, `tab`, `accordion`, `button`, `button-small`, `filter`, `link`, `table-header`, `caption`.

Each style's comment names the UAT rule it was copied from. Sizes that change on smaller screens are in `textStyleResponsive`, keyed by UAT's two breakpoints (1024.98px and 1199.98px), and `tokens.css` writes them into media queries. So `@include text-style(heading-1)` gives 42px on desktop and 28px below 1025px with no media query in the component.

To add a style, copy it from a UAT rule, add it to `textStyle` (and to `textStyleResponsive` if UAT changes it on smaller screens), then regenerate `tokens.css`.

### The `state` group

This is the most important group in the system. It holds one definition of each interaction state, shared by **every** component:

```javascript
state: {
  hoverSurface, activeSurface, hoverBorder,
  focusBorder, focusRing,
  selectedSurface, selectedBorder, selectedText,
  errorBorder, errorRing, errorText,
  disabledSurface, disabledBorder, disabledText,
}
```

So the blue outline on a focused Input is not a separate value from the one on a focused Select, Checkbox or Tab — they are all `state.focusRing`. Change it once and every control in the library updates together.

## Layer 3 — Component tokens (`components.js`)

Exports a **function**, because component tokens can reference the resolved semantic set for the active mode:

```javascript
export function createComponents(semantic) {
  return { field, button, card, tag, modal, menu, /* ... */ };
}
```

The split used throughout:

- **Geometry** (height, padding, radius) → lives here.
- **Colour** → comes from semantic tokens at the point of use.
- **Type** → comes from the semantic text styles, through `@include text-style(name)`.

The `field` entry is shared: Input, Textarea, Select and SearchBar all read it, which is why they are pixel-identical.

## Mixins (`_mixins.scss`)

Tokens make the *values* shared; mixins make the *treatment* shared.

| Mixin | Used by |
|-------|---------|
| `focus-ring` | fields — recolours the border and adds the ring |
| `focus-ring-only` | buttons, tabs, menu options — ring only, no border change |
| `error-focus-ring` | fields in an error state |
| `field-base($size)` | Input, Textarea, Select trigger, SearchBar |
| `disabled-state` | anything disableable |
| `visually-hidden` | the native inputs behind Checkbox / Radio / Switch |
| `truncate` | general |
| `text-style($name)` | Energia text styles from the UAT type scale; resizes at UAT's breakpoints with no media query |
| `hover-surface`, `hover-border`, `hover-text` | the shared hover state — see MOTION.md |
| `glass-panel`, `glass-panel-strong` | frosted panes: menus, modals, tooltips, glass Cards |

```scss
@use '../../../theme/mixins' as *;

.root {
  @include field-base(md);
  padding: var(--global-spacing-md);
}
```

## Resolving the theme (`index.js`)

```javascript
export function createTheme() {
  return {
    global,
    semantic,
    components: createComponents(semantic),
    motion,
    textStyleResponsive,
  };
}
```

`scripts/emit-tokens.mjs` writes those resolved values to `src/theme/tokens.css`. A path such as `semantic.colors.text.primary` becomes `--semantic-colors-text-primary`. Every value is on `:root`. Text styles that change on smaller screens get their overrides in `@media (max-width: …)` blocks at UAT's breakpoints, generated from `textStyleResponsive` in `semantic.js`.

Stylesheets then read the variable:

```scss
color: var(--semantic-colors-text-primary);
```

Regenerate after a token edit:

```bash
node --import ./scripts/register-loader.mjs scripts/emit-tokens.mjs
```

JavaScript that needs the object — token stories, shader tints — calls `useTheme()` from `@/theme/ThemeProvider`.

## Document styles (`globals.css`)

`src/theme/globals.css` is the reset, imported from `layout.js` next to `tokens.css`. It:

- paints the canvas and body text from semantic variables;
- makes form controls inherit typography;
- provides a fallback `:focus-visible` outline;
- honours `prefers-reduced-motion`.

## Mapping to Figma

| Code | Figma |
|------|-------|
| `global.js` | "Primitives" variable collection |
| `semantic.js` | "Semantic" collection (one mode) |
| `components.js` | "Components" collection |
| A component's props | Component properties / variant set |
| `state.*` tokens | The variables bound to interaction states |

Because both sides share the same names and the same layering, a change in either can be translated into the other.

## How a page receives the theme

`layout.js` imports `tokens.css` and `globals.css`. CSS modules are ordinary stylesheets, so they do not need a style registry or a compiler flag.
