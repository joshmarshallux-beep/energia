/**
 * LAYER 1 — GLOBAL TOKENS (primitives)
 *
 * Raw values only. No semantic meaning, no component knowledge.
 * This layer is the equivalent of a "Primitives" variable collection in Figma.
 *
 * Rebranding rule: to reskin the whole library, you usually only need to
 * change the `brand` colour ramp below. Everything else derives from it
 * through semantic.js.
 */

const GRID_GUTTER = 15;
const GRID_MARGIN = 20;

/** One fixed-container grid tier: the column width is derived, not typed in. */
function gridTier(minWidth, columns, container) {
  const columnWidth = (container - 2 * GRID_MARGIN - (columns - 1) * GRID_GUTTER) / columns;
  return {
    minWidth: `${minWidth}px`,
    columns,
    gutter: `${GRID_GUTTER}px`,
    margin: `${GRID_MARGIN}px`,
    container: `${container}px`,
    columnWidth: `${Math.round(columnWidth * 100) / 100}px`,
  };
}

export const global = {
  colors: {
    // Absolute
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',

    // Neutral ramp — surfaces, text, borders
    neutral0: '#FFFFFF',
    neutral50: '#FAFAFA',
    neutral100: '#F4F4F5',
    neutral200: '#E4E4E7',
    neutral300: '#D4D4D8',
    neutral400: '#A1A1AA',
    neutral500: '#71717A',
    neutral600: '#52525B',
    neutral700: '#3F3F46',
    neutral800: '#27272A',
    neutral900: '#18181B',
    neutral950: '#09090B',

    // Brand ramp — swap these to rebrand the library
    // Neutral-black primary: high-contrast and minimal
    brand50: '#FAFAFA',
    brand100: '#F4F4F5',
    brand200: '#E4E4E7',
    brand300: '#D4D4D8',
    brand400: '#A1A1AA',
    brand500: '#18181B',
    brand600: '#09090B',
    brand700: '#000000',
    brand800: '#000000',
    brand900: '#000000',

    // Success
    green50: '#ECFDF5',
    green100: '#D1FAE5',
    green200: '#A7F3D0',
    green400: '#34D399',
    green500: '#10B981',
    green600: '#059669',
    green700: '#047857',
    green900: '#064E3B',

    // Warning
    amber50: '#FFFBEB',
    amber100: '#FEF3C7',
    amber200: '#FDE68A',
    amber400: '#FBBF24',
    amber500: '#F59E0B',
    amber600: '#D97706',
    amber700: '#B45309',
    amber900: '#78350F',

    // Danger
    red50: '#FEF2F2',
    red100: '#FEE2E2',
    red200: '#FECACA',
    red400: '#F87171',
    red500: '#EF4444',
    red600: '#DC2626',
    red700: '#B91C1C',
    red800: '#991B1B',
    red900: '#7F1D1D',
  },

  /**
   * ENERGIA PALETTE — named to match the Energia Figma library
   * ("Primitive: Colour"), so `primary/pink/pink-02` in Figma is
   * `global.primary.pink['pink-02']` here and `--global-primary-pink-pink-02`
   * in CSS. Keep these names in step with the library.
   */
  primary: {
    pink: {
      'pink-01': '#A6255F',
      'pink-02': '#E10078',
    },
    primary2: {
      'primary2-600': '#D44385',
    },
    blue: {
      'blue-02': '#0F2B5A',
      'blue-03': '#1A438D',
      'blue-04': '#2560A5',
    },
    mono: {
      white: '#FFFFFF',
    },
    // Energia button pinks: pink-700 is the library's "pink(primary2-700)",
    // the rest are "pink-extended--(primary-2)/…"
    'pink-extended': {
      'pink-50': '#F5D5E4',
      'pink-500': '#D95892',
      'pink-700': '#AF195F',
      'pink-800': '#B72666',
      'pink-900': '#A6255F',
    },
    // Library "primary/purple-extended--(primary-1)/…". 850 is the Accordion
    // title and the signed-in page background; the rest are the surface
    // steps measured on the One Account UAT site (its --bs-primary1-* ramp).
    'purple-extended': {
      'purple-100': '#E5DEF8',
      'purple-800': '#5D4396',
      'purple-850': '#3F297B',
      'purple-900': '#3C2373',
    },
    // One Account "misc" purples: primary--dark and data-box, both darker
    // than the purple ramp.
    'purple-misc': {
      'purple-dark': '#37226F',
      'purple-data-box': '#261B55',
    },
    // Hard-coded in the One Account UAT stylesheet, outside its palette
    // variables. UAT is the source of truth, so these are kept exact:
    // lilac-grey  .slider-dashboard .slick-slide (inactive tab)
    // purple-muted .odp (half-hourly download panel)
    // blue-grey   .card .card-header (My Details card header)
    'off-palette': {
      'lilac-grey': '#B1ADBD',
      'purple-muted': '#7767A5',
      'blue-grey': '#E4EBF3',
      // Text colours hard-coded in UAT CSS:
      // black-soft   .table-row--light td, .radio--custom label
      // grey-dark    .table tr, .card .card-body, .meter-readings__* p
      // purple-alert .alert__title, .notification-subject
      'black-soft': '#0B0B0B',
      'grey-dark': '#434343',
      'purple-alert': '#4B2E8A',
    },
    // One Account --eg-misc-validation, the error text red.
    misc: {
      'misc-validation': '#BF1515',
    },
  },

  // Translucent overlays measured on the One Account site.
  alpha: {
    'white-10': 'rgba(255, 255, 255, 0.10)',
    'white-40': 'rgba(255, 255, 255, 0.40)',
    'black-48': 'rgba(0, 0, 0, 0.48)',
  },

  secondary: {
    orange: {
      'orange-600': '#E2713A',
    },
    'orange-extended': {
      'orange-500': '#E57F4E',
      'orange-700': '#CB6634',
    },
  },

  // Energia greys used by the form controls (Checkbox / Radio):
  // `tertiary/tertiary-1/600` in Figma is `global.tertiary['tertiary-1']['600']`.
  tertiary: {
    'tertiary-1': {
      50: '#EBEBEB',
      200: '#C2C2C2',
      600: '#707070',
      800: '#474747',
      900: '#333333',
    },
    'tertiary-2': {
      100: '#F2F3F3',
      600: '#797A7A',
    },
  },

  shades: {
    white: '#FFFFFF',
    black: '#000000',
  },

  neutral: {
    'neutral-50': '#F8FAFC',
    'neutral-100': '#F1F5F9',
    'neutral-200': '#E2E8F0',
    'neutral-300': '#CBD5E1',
    'neutral-400': '#94A3B8',
    'neutral-500': '#64748B',
    'neutral-600': '#475569',
    'neutral-800': '#1E293B',
  },

  /**
   * ENERGIA TYPOGRAPHY — Figma "Typography Tokens". The families resolve to
   * the faces loaded with next/font in app/layout.js (exposed as
   * --font-roboto and --font-nunito); Figma stores the plain family names
   * "Roboto" and "Nunito".
   *
   * `fontFamily-body` is the Nunito face the library's form text styles use
   * (label/label-m-bold, Paragraph/P2/Regular, body/body-xs).
   */
  font: {
    // Locator (Energia's brand face, an Adobe font) is used where it is
    // activated; Roboto stands in everywhere else.
    // UAT loads the face as "Locator-Bold" (/dist/font/locator-bold-webfont.woff)
    // and uses it for every heading. The licensed file is not in this repo.
    'fontFamily-main': "Locator-Bold, Locator, var(--font-roboto), Roboto, system-ui, sans-serif",
    'fontFamily-body': "var(--font-nunito), Nunito, system-ui, sans-serif",
    // Code samples in the showcase only. Not part of the UAT type scale.
    'fontFamily-mono': "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace",
  },

  fontWeight: {
    'fontWeight-regular': 400, // "Regular" in Figma
    'fontWeight-bold': 700, // "Bold" in Figma
  },

  /**
   * ENERGIA TYPE SCALE — every font size the One Account UAT type scale uses,
   * in px as UAT writes them (UAT's root font size is 10px, so its 1.6rem
   * body is 16px).
   */
  fontSize: {
    'fontSize-11': '11px',
    'fontSize-14': '14px',
    'fontSize-15': '15px',
    'fontSize-16': '16px',
    'fontSize-18': '18px',
    'fontSize-20': '20px',
    'fontSize-22': '22px',
    'fontSize-24': '24px',
    'fontSize-26': '26px',
    'fontSize-28': '28px',
    'fontSize-32': '32px',
    'fontSize-42': '42px',
    'fontSize-56': '56px',
  },

  // UAT's two type breakpoints. Headings and .paragraph step down at
  // 1024.98px; the display, block titles and body step down at 1199.98px.
  breakpoint: {
    'breakpoint-lg': '1024.98px',
    'breakpoint-xl': '1199.98px',
  },

  /*
   * Layout grid, from UAT's Bootstrap 5 grid. UAT's root font size is 10px,
   * so Bootstrap's 1.5rem gutter renders as 15px; UAT also overrides the
   * container padding to 20px. Columns are this library's choice (4 on
   * mobile, 6 on tablet, 12 above), not Bootstrap's 12 everywhere.
   *
   * Mobile is fluid on the site (0–767px, 20px margins). Its `container` is
   * the 375px design width instead, so Figma can draw every breakpoint as one
   * centred grid whose values switch by variable mode (Figma Grid collection,
   * ✦ Grids page). Primitives mirror these as `grid/<bp>/<prop>`.
   */
  grid: {
    xs: gridTier(0, 4, 375),
    md: gridTier(768, 6, 720),
    lg: gridTier(992, 12, 960),
    xl: gridTier(1200, 12, 1140),
    xxl: gridTier(1400, 12, 1320),
  },

  // Alpha values used for overlays and translucent states
  alphas: {
    overlayLight: 'rgba(9, 9, 11, 0.45)',
    brandRingLight: 'rgba(9, 9, 11, 0.25)',
    dangerRingLight: 'rgba(239, 68, 68, 0.30)',
    hoverLight: 'rgba(9, 9, 11, 0.04)',
    activeLight: 'rgba(9, 9, 11, 0.08)',
  },

  spacing: {
    none: '0',
    xxs: '0.125rem', // 2px
    xs: '0.25rem', //   4px
    sm: '0.5rem', //    8px
    md: '0.75rem', //   12px
    lg: '1rem', //      16px
    xl: '1.5rem', //    24px
    xxl: '2rem', //     32px
    xxxl: '3rem', //    48px
  },

  radii: {
    none: '0',
    sm: '0.25rem', //  4px
    md: '0.5rem', //   8px
    lg: '0.75rem', //  12px
    xl: '1rem', //     16px
    full: '9999px',
  },

  borderWidths: {
    none: '0',
    thin: '1px',
    thick: '2px',
    ring: '3px', // focus ring thickness — see mixins.focusRing
  },

  // Control heights keep Button / Input / Select / SearchBar aligned on a row
  sizes: {
    control: {
      sm: '2rem', //    32px
      md: '2.5rem', //  40px
      lg: '3rem', //    48px
    },
    icon: {
      sm: '0.875rem',
      md: '1rem',
      lg: '1.25rem',
    },
  },

  shadows: {
    none: 'none',
    xs: '0 1px 2px rgba(9, 9, 11, 0.06)',
    sm: '0 1px 3px rgba(9, 9, 11, 0.08), 0 1px 2px rgba(9, 9, 11, 0.04)',
    md: '0 4px 12px rgba(9, 9, 11, 0.08), 0 2px 4px rgba(9, 9, 11, 0.04)',
    lg: '0 12px 28px rgba(9, 9, 11, 0.12), 0 4px 8px rgba(9, 9, 11, 0.06)',
  },

  /* Backdrop blur strengths for glass surfaces */
  blurs: {
    glass: '14px',
    strong: '22px',
  },

  /**
   * Raw motion primitives are declared in theme/motion.js, which builds both
   * the CSS and the GSAP representation of each curve from one set of control
   * points. They are surfaced on the theme as `theme.motion`.
   */

  opacities: {
    disabled: 0.45,
    muted: 0.7,
    full: 1,
  },

  zIndex: {
    base: 0,
    raised: 10,
    dropdown: 1000,
    sticky: 1100,
    overlay: 1200,
    modal: 1300,
    tooltip: 1400,
  },
};
