import { global } from './global';
import { cssDurations, curves } from './motion';

/**
 * LAYER 2 — SEMANTIC TOKENS (purpose)
 *
 * Maps primitives to *roles*. Components must never reach into `global`
 * for a colour — they read a role from here, so one edit re-skins everything.
 *
 * This layer is the equivalent of a "Semantic" variable collection in Figma
 * with two modes: Light and Dark. Both objects below have an identical shape,
 * which is what makes the Figma mode-swap a 1:1 mapping.
 *
 * The `state` group is the important one: `state.focusRing` is a single token
 * shared by Input, Select, SearchBar, Button, Checkbox, Tabs and everything
 * else that can receive focus. Change it once, every component follows.
 */

// Mode-independent roles (type scale, motion) — identical in light and dark.
const shared = {
  typography: {
    display: {
      family: global.fontFamilies.sans,
      size: global.fontSizes.xxxl,
      weight: global.fontWeights.bold,
      lineHeight: global.lineHeights.tight,
      letterSpacing: global.letterSpacings.tight,
    },
    heading: {
      family: global.fontFamilies.sans,
      size: global.fontSizes.xl,
      weight: global.fontWeights.semibold,
      lineHeight: global.lineHeights.snug,
      letterSpacing: global.letterSpacings.tight,
    },
    subheading: {
      family: global.fontFamilies.sans,
      size: global.fontSizes.lg,
      weight: global.fontWeights.semibold,
      lineHeight: global.lineHeights.snug,
      letterSpacing: global.letterSpacings.normal,
    },
    body: {
      family: global.fontFamilies.sans,
      size: global.fontSizes.md,
      weight: global.fontWeights.regular,
      lineHeight: global.lineHeights.normal,
      letterSpacing: global.letterSpacings.normal,
    },
    label: {
      family: global.fontFamilies.sans,
      size: global.fontSizes.sm,
      weight: global.fontWeights.medium,
      lineHeight: global.lineHeights.snug,
      letterSpacing: global.letterSpacings.normal,
    },
    caption: {
      family: global.fontFamilies.sans,
      size: global.fontSizes.xs,
      weight: global.fontWeights.regular,
      lineHeight: global.lineHeights.snug,
      letterSpacing: global.letterSpacings.normal,
    },
    code: {
      family: global.fontFamilies.mono,
      size: global.fontSizes.sm,
      weight: global.fontWeights.regular,
      lineHeight: global.lineHeights.normal,
      letterSpacing: global.letterSpacings.normal,
    },
  },

  /**
   * CSS transition shorthands, built from the same curves GSAP uses.
   * A CSS `transition` written with `motion.fast` and a GSAP tween written
   * with `ease: 'glass'` are the identical easing function.
   */
  motion: {
    fast: `${cssDurations.press} ${curves.glass.css}`,
    base: `${cssDurations.hover} ${curves.glass.css}`,
    slow: `${cssDurations.settle} ${curves.glass.css}`,
    entrance: `${cssDurations.reveal} ${curves.glass.css}`,
    exit: `${cssDurations.press} ${curves.glassIn.css}`,
    travel: `${cssDurations.travel} ${curves.glassInOut.css}`,
  },

  /**
   * ENERGIA ROLES — named to match the Energia Figma library
   * (".Semantic: Colours"): `button/button-primary` in Figma is
   * `--semantic-button-button-primary` in CSS. The library has a single mode,
   * so these are identical in light and dark.
   */
  /**
   * BACKGROUNDS AND SURFACES — measured across the One Account UAT pages
   * (billing dashboard, usage, bills, payments, letters, details, meter
   * readings, notifications, half-hourly usage, renew, help).
   *
   * `background/*` is the full-bleed layer a page or band sits on.
   * `surface/*` is anything placed on a background: cards, panels, rows,
   * tiles. Both are ordered from furthest back to closest to the viewer,
   * and surfaces are split by the background they sit on, light or brand.
   */
  background: {
    // Furthest back: the dark brand canvases
    'background-brand-deep': global.primary['purple-misc']['purple-dark'],
    'background-brand': global.primary['purple-extended']['purple-850'],
    // Light canvases
    'background-subtle': global.neutral['neutral-100'],
    'background-default': global.shades.white,
    // In front of everything: the dimmer behind a modal
    'background-scrim': global.alpha['black-48'],
  },
  surface: {
    // On a brand background, from sunken to raised
    'surface-brand-sunken': global.primary['purple-misc']['purple-data-box'],
    'surface-brand-inset': global.primary['purple-extended']['purple-900'],
    'surface-brand-raised': global.primary['purple-extended']['purple-800'],
    'surface-brand-raised-strong': global.primary['off-palette']['purple-muted'],
    'surface-brand-translucent': global.alpha['white-10'],
    'surface-brand-translucent-strong': global.alpha['white-40'],
    'surface-brand-tab': global.primary['off-palette']['lilac-grey'],
    // On a light background, from the base card to its tints and states
    'surface-default': global.shades.white,
    'surface-subtle': global.neutral['neutral-100'],
    'surface-muted': global.tertiary['tertiary-2']['100'],
    'surface-card-header': global.primary['off-palette']['blue-grey'],
    'surface-strong': global.neutral['neutral-200'],
    'surface-accent': global.primary['purple-extended']['purple-100'],
  },

  // Tertiary is the library's outline "Ghost CTA": the tertiary roles colour
  // its border and label; it only fills when pressed or disabled.
  button: {
    'button-primary': global.primary['pink-extended']['pink-700'],
    'button-primary-hover': global.primary['pink-extended']['pink-500'],
    'button-primary-pressed': global.primary['pink-extended']['pink-900'],
    'button-secondary': global.secondary.orange['orange-600'],
    'button-secondary-hover': global.secondary['orange-extended']['orange-500'],
    'button-secondary-pressed': global.secondary['orange-extended']['orange-700'],
    'button-tertiary': global.primary['pink-extended']['pink-700'],
    'button-tertiary-hover': global.primary['pink-extended']['pink-500'],
    'button-tertiary-pressed': global.primary['pink-extended']['pink-500'],
    'button-tertiary-pressed-fill': global.primary['pink-extended']['pink-50'],
    'button-tertiary-disabled': global.neutral['neutral-100'],
    'button-disabled': global.neutral['neutral-200'],
  },
  /**
   * Radio roles, from the Energia Checkbox component set (Type=Radio). The
   * library binds primitives directly, so these follow the `input/*` naming.
   * Disabled is drawn in greys rather than faded. Focus reuses focus/focus
   * and error reuses the input error red; neither is drawn in the library.
   */
  radio: {
    'radio-surface': global.shades.white,
    'radio-border': global.tertiary['tertiary-1']['600'],
    'radio-surface-hover': global.tertiary['tertiary-2']['100'],
    'radio-border-hover': global.tertiary['tertiary-2']['600'],
    'radio-selected': global.primary['pink-extended']['pink-700'],
    'radio-surface-disabled': global.tertiary['tertiary-1']['50'],
    'radio-border-disabled': global.tertiary['tertiary-1']['200'],
    'radio-label': global.tertiary['tertiary-1']['800'],
    'radio-label-disabled': global.tertiary['tertiary-1']['200'],
    'radio-border-error': global.colors.red500,
    // Checkbox (Type=Multi-Select) shares the radio roles; the tick is white.
    'radio-check': global.shades.white,
  },
  /**
   * Accordion roles, from the Energia library molecule/accordion. Hover is
   * not drawn in the library; it reuses the radio hover grey.
   */
  accordion: {
    'accordion-surface': global.shades.white,
    'accordion-surface-hover': global.tertiary['tertiary-2']['100'],
    'accordion-title': global.primary['purple-extended']['purple-850'],
    'accordion-icon': global.primary['purple-extended']['purple-850'],
    'accordion-body': global.shades.black,
    'accordion-disabled': global.tertiary['tertiary-1']['200'],
  },
  /**
   * TEXT — measured across the same One Account UAT pages as the surfaces.
   * Ordered by the background the text sits on, then from strongest to
   * weakest: neutral copy on light, brand and accent copy on light, copy on
   * brand or colour, then states.
   */
  text: {
    // Neutral copy on light, strongest to weakest. UAT draws five
    // near-blacks (#0B0B0B, #0F172A, #1E2B38, #212529, #333333); they are
    // consolidated to text-strong and text-default by design decision.
    'text-strong': global.primary['off-palette']['black-soft'],
    'text-default': global.tertiary['tertiary-1']['900'],
    'text-soft': global.primary['off-palette']['grey-dark'],
    'text-secondary': global.neutral['neutral-600'],
    'text-subtle': global.tertiary['tertiary-1']['600'],
    // Brand and accent copy on light
    'text-heading': global.primary['purple-extended']['purple-900'],
    'text-brand': global.primary['purple-extended']['purple-850'],
    'text-alert-title': global.primary['off-palette']['purple-alert'],
    'text-accent': global.primary['pink-extended']['pink-700'],
    'text-accent-strong': global.primary['pink-extended']['pink-800'],
    'text-link': global.secondary.orange['orange-600'],
    // On brand backgrounds and filled buttons
    'text-on-brand': global.shades.white,
    // Library roles from Figma. Button's filled label now reads
    // text-on-brand to match UAT's pure white; text-on-colour is kept as the
    // Figma value and is unused. The disabled role is still used by Button.
    'text-on-colour': global.neutral['neutral-50'],
    'text-on-colour-disabled': global.neutral['neutral-400'],
    // States
    'text-placeholder': global.neutral['neutral-400'],
    'text-disabled': global.neutral['neutral-400'],
    'text-error': global.primary.misc['misc-validation'],
  },
  icon: {
    'icon-inverse': global.primary.mono.white,
  },
  focus: {
    focus: global.primary.blue['blue-03'],
  },

  /**
   * Form field roles (Input, Select, Textarea), from the Energia input
   * component. The library binds primitives directly there, so these roles
   * follow the `button/*` naming. Hover and focus are not drawn in the
   * library: hover steps the border to neutral-500 and focus reuses
   * focus/focus. The library's error red is unbound #EF4444, i.e. red500.
   */
  input: {
    'input-surface': global.primary.mono.white,
    'input-surface-disabled': global.neutral['neutral-100'],
    'input-border': global.neutral['neutral-300'],
    'input-border-hover': global.neutral['neutral-500'],
    'input-border-focus': global.primary.blue['blue-03'],
    'input-border-error': global.colors.red500,
    'input-label': global.neutral['neutral-600'],
    'input-text': global.neutral['neutral-800'],
    'input-placeholder': global.neutral['neutral-400'],
    'input-text-disabled': global.neutral['neutral-400'],
    'input-helper': global.neutral['neutral-500'],
    'input-error': global.colors.red500,
    'input-icon': global.neutral['neutral-600'],
  },
};

const light = {
  ...shared,

  colors: {
    // Surfaces — from furthest back to closest to the viewer
    background: {
      canvas: global.colors.neutral0,
      subtle: global.colors.neutral50,
      sunken: global.colors.neutral100,
      raised: global.colors.neutral0,
      overlay: global.colors.neutral0,
      inverse: global.colors.neutral900,
      scrim: global.alphas.overlayLight,
    },

    // Text
    text: {
      primary: global.colors.neutral900,
      secondary: global.colors.neutral600,
      muted: global.colors.neutral500,
      placeholder: global.colors.neutral400,
      disabled: global.colors.neutral400,
      inverse: global.colors.neutral0,
      onAccent: global.colors.neutral0,
      link: global.colors.brand600,
    },

    // Borders
    border: {
      subtle: global.colors.neutral200,
      default: global.colors.neutral300,
      strong: global.colors.neutral400,
      inverse: global.colors.neutral700,
    },

    // Brand / accent
    accent: {
      subtle: global.colors.brand50,
      muted: global.colors.brand100,
      border: global.colors.brand300,
      default: global.colors.brand500,
      hover: global.colors.brand600,
      active: global.colors.brand700,
      text: global.colors.brand700,
      onAccent: global.colors.neutral0,
    },

    // Feedback families — every one has the same 5 slots
    feedback: {
      info: {
        surface: global.colors.brand50,
        border: global.colors.brand200,
        text: global.colors.brand700,
        solid: global.colors.brand500,
        onSolid: global.colors.neutral0,
      },
      success: {
        surface: global.colors.green50,
        border: global.colors.green200,
        text: global.colors.green700,
        solid: global.colors.green600,
        onSolid: global.colors.neutral0,
      },
      warning: {
        surface: global.colors.amber50,
        border: global.colors.amber200,
        text: global.colors.amber700,
        solid: global.colors.amber500,
        onSolid: global.colors.neutral900,
      },
      danger: {
        surface: global.colors.red50,
        border: global.colors.red200,
        text: global.colors.red700,
        solid: global.colors.red600,
        solidHover: global.colors.red700,
        solidActive: global.colors.red800,
        onSolid: global.colors.neutral0,
      },
      neutral: {
        surface: global.colors.neutral100,
        border: global.colors.neutral200,
        text: global.colors.neutral700,
        solid: global.colors.neutral600,
        onSolid: global.colors.neutral0,
      },
    },

    /**
     * INTERACTION STATES — shared by every interactive component.
     * These are the tokens that keep an Input's focus ring identical to a
     * Select's, a Tab's and a Checkbox's.
     */
    state: {
      hoverSurface: global.alphas.hoverLight,
      activeSurface: global.alphas.activeLight,
      hoverBorder: global.colors.neutral400,

      focusBorder: global.colors.brand500,
      focusRing: global.alphas.brandRingLight,

      selectedSurface: global.colors.brand50,
      selectedBorder: global.colors.brand500,
      selectedText: global.colors.brand700,

      errorBorder: global.colors.red500,
      errorRing: global.alphas.dangerRingLight,
      errorText: global.colors.red600,

      disabledSurface: global.colors.neutral100,
      disabledBorder: global.colors.neutral200,
      disabledText: global.colors.neutral400,
    },

    /**
     * GLASS — translucent surfaces that let the page show through.
     * `highlight` is the bright inner edge where light catches the top of a
     * pane; `shade` is the soft inner shadow on the lower edge.
     */
    glass: {
      surface: 'rgba(255, 255, 255, 0.70)',
      surfaceStrong: 'rgba(255, 255, 255, 0.88)',
      highlight: 'rgba(255, 255, 255, 0.95)',
      shade: 'rgba(9, 9, 11, 0.05)',
    },

    /**
     * DISPERSION — decorative accents for the backdrops behind glass
     * surfaces. Never used for hover or other interactive states; those come
     * from `state`.
     */
    dispersion: {
      cyan: 'rgba(34, 211, 238, 0.88)',
      violet: 'rgba(139, 92, 246, 0.85)',
      amber: 'rgba(245, 158, 11, 0.78)',
      rose: 'rgba(236, 72, 153, 0.80)',
      sheen: 'rgba(255, 255, 255, 0.90)',
    },
  },

  shadows: global.shadows.light,
};

const dark = {
  ...shared,

  colors: {
    background: {
      canvas: global.colors.neutral950,
      subtle: global.colors.neutral900,
      sunken: global.colors.black,
      raised: global.colors.neutral900,
      overlay: global.colors.neutral800,
      inverse: global.colors.neutral0,
      scrim: global.alphas.overlayDark,
    },

    text: {
      primary: global.colors.neutral50,
      secondary: global.colors.neutral300,
      muted: global.colors.neutral400,
      placeholder: global.colors.neutral500,
      disabled: global.colors.neutral600,
      inverse: global.colors.neutral900,
      onAccent: global.colors.neutral0,
      link: global.colors.neutral200,
    },

    border: {
      subtle: global.colors.neutral800,
      default: global.colors.neutral700,
      strong: global.colors.neutral600,
      inverse: global.colors.neutral300,
    },

    accent: {
      subtle: global.alphas.whiteSubtle,
      muted: global.alphas.whiteMuted,
      border: global.colors.neutral600,
      default: global.colors.neutral0,
      hover: global.colors.neutral200,
      active: global.colors.neutral300,
      text: global.colors.neutral200,
      onAccent: global.colors.neutral950,
    },

    feedback: {
      info: {
        surface: 'rgba(255, 255, 255, 0.08)',
        border: 'rgba(255, 255, 255, 0.20)',
        text: global.colors.neutral300,
        solid: global.colors.neutral300,
        onSolid: global.colors.neutral950,
      },
      success: {
        surface: 'rgba(16, 185, 129, 0.14)',
        border: 'rgba(16, 185, 129, 0.32)',
        text: global.colors.green400,
        solid: global.colors.green500,
        onSolid: global.colors.neutral950,
      },
      warning: {
        surface: 'rgba(245, 158, 11, 0.14)',
        border: 'rgba(245, 158, 11, 0.32)',
        text: global.colors.amber400,
        solid: global.colors.amber500,
        onSolid: global.colors.neutral950,
      },
      danger: {
        surface: 'rgba(239, 68, 68, 0.14)',
        border: 'rgba(239, 68, 68, 0.32)',
        text: global.colors.red400,
        solid: global.colors.red500,
        solidHover: global.colors.red600,
        solidActive: global.colors.red700,
        onSolid: global.colors.neutral0,
      },
      neutral: {
        surface: global.colors.neutral800,
        border: global.colors.neutral700,
        text: global.colors.neutral300,
        solid: global.colors.neutral600,
        onSolid: global.colors.neutral0,
      },
    },

    state: {
      hoverSurface: global.alphas.hoverDark,
      activeSurface: global.alphas.activeDark,
      hoverBorder: global.colors.neutral600,

      focusBorder: global.colors.neutral300,
      focusRing: global.alphas.brandRingDark,

      selectedSurface: 'rgba(255, 255, 255, 0.12)',
      selectedBorder: global.colors.neutral300,
      selectedText: global.colors.neutral100,

      errorBorder: global.colors.red400,
      errorRing: global.alphas.dangerRingDark,
      errorText: global.colors.red400,

      disabledSurface: global.colors.neutral800,
      disabledBorder: global.colors.neutral800,
      disabledText: global.colors.neutral600,
    },

    glass: {
      surface: 'rgba(24, 24, 27, 0.64)',
      surfaceStrong: 'rgba(24, 24, 27, 0.86)',
      highlight: 'rgba(255, 255, 255, 0.12)',
      shade: 'rgba(0, 0, 0, 0.35)',
    },

    /* Brighter on dark, where the fringe has to survive a low-luminance
       backdrop. Pushed to full vivid so the prismatic ring pops. */
    dispersion: {
      cyan: 'rgba(34, 211, 238, 0.90)',
      violet: 'rgba(167, 139, 250, 0.88)',
      amber: 'rgba(250, 204, 21, 0.78)',
      rose: 'rgba(244, 114, 182, 0.82)',
      sheen: 'rgba(255, 255, 255, 0.40)',
    },
  },

  shadows: global.shadows.dark,
};

/** Both modes, shaped identically. Consumed by createTheme() in index.js. */
export const semantic = { light, dark };

export const themeModes = ['light', 'dark'];
