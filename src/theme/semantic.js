import { global } from './global';
import { cssDurations, curves } from './motion';

/**
 * LAYER 2 — SEMANTIC TOKENS (purpose)
 *
 * Maps primitives to *roles*. Components must never reach into `global`
 * for a colour — they read a role from here, so one edit re-skins everything.
 *
 * This layer is the equivalent of a "Semantic" variable collection in Figma.
 * The library has one colour mode (light), matching the UAT site.
 *
 * The `state` group is the important one: `state.focusRing` is a single token
 * shared by Input, Select, SearchBar, Button, Checkbox, Tabs and everything
 * else that can receive focus. Change it once, every component follows.
 */

// Roles shared by the whole library (type, motion and the Energia roles).
/**
 * One UAT text style. Family, size and weight alias the Energia primitives;
 * line height and letter spacing are kept exactly as UAT writes them (a
 * unitless ratio or px).
 */
function textStyle(family, size, weight, lineHeight, letterSpacing = 'normal') {
  return {
    family: global.font[`fontFamily-${family}`],
    size: global.fontSize[`fontSize-${size}`],
    weight: global.fontWeight[`fontWeight-${weight}`],
    lineHeight,
    letterSpacing,
  };
}

const shared = {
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
   * `--semantic-button-button-primary` in CSS.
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

  /**
   * TEXT STYLES — the One Account UAT type scale, desktop values. Ordered
   * largest to smallest within each group: display and headings, block
   * titles, body, then UI text. Each is copied from the UAT rule named in
   * its comment. Smaller-screen overrides are in `textStyleResponsive`
   * below and are written into tokens.css inside UAT's own breakpoints.
   *
   * Read one in SCSS with `@include text-style(heading-1)`.
   */
  textStyle: {
    // Display and headings (Locator-Bold)
    display: textStyle('main', 56, 'bold', '66px', '-1.68px'), // .banner-block__header
    'heading-1': textStyle('main', 42, 'bold', 1.27), // h1
    'heading-2': textStyle('main', 32, 'bold', 1.28), // h2
    'heading-3': textStyle('main', 26, 'bold', 1.35), // h3
    'heading-4': textStyle('main', 24, 'bold', 1.35), // h4
    'heading-5': textStyle('main', 22, 'bold', '28px', '0px'), // .alert__title (UAT: Locator-Regular, bold); 15/20 below 1025px
    'heading-6': textStyle('main', 20, 'bold', 1.38), // UAT h5
    // Body (Nunito)
    'body-large': textStyle('body', 20, 'regular', 1.36), // .text-large
    'body-paragraph': textStyle('body', 18, 'regular', 1.33), // .paragraph
    body: textStyle('body', 16, 'regular', 1.5), // body
    'body-small': textStyle('body', 14, 'regular', 1.5), // .text-small
    // Bold body: the same sizes and line heights as the four styles above,
    // in Nunito Bold, for emphasis inside body copy. Not separate UAT styles.
    'body-large-bold': textStyle('body', 20, 'bold', 1.36),
    'body-paragraph-bold': textStyle('body', 18, 'bold', 1.33),
    'body-bold': textStyle('body', 16, 'bold', 1.5),
    'body-small-bold': textStyle('body', 14, 'bold', 1.5),
    // Forms (Nunito)
    label: textStyle('body', 16, 'bold', 1.2), // .form__input-wrapper label
    input: textStyle('body', 15, 'bold', '22px'), // .base-form .input
    'input-prominent': textStyle('body', 18, 'regular', '27px'), // .form__input input (sign-in)
    option: textStyle('body', 16, 'bold', 1.5), // .radio--custom label (body size, bold)
    error: textStyle('body', 14, 'bold', 1.38), // .field-validation-error
    // Navigation and controls (Nunito)
    nav: textStyle('body', 16, 'bold', 1.2), // header and drawer nav links
    tab: textStyle('body', 18, 'bold', '27px'), // .swipe-tab (dashboard tabs)
    accordion: textStyle('body', 18, 'bold', 1.5), // .accordion .panel-header label
    button: textStyle('body', 16, 'bold', '20px'), // .btn
    'button-small': textStyle('body', 14, 'bold', '20px'), // small .btn (View)
    filter: textStyle('body', 14, 'bold', '19.2px', '-0.14px'), // .filter--primary / --white (year chips)
    link: textStyle('body', 15, 'regular', 1.27), // .hyper-link (footer links)
    // link-strong (16 bold) is body-bold; this is the 14px login link
    'link-strong-small': textStyle('body', 14, 'bold', '21px'), // .link--secondary.bold
    'table-header': textStyle('body', 14, 'bold', 1.2, '-0.14px'), // .table th
    caption: textStyle('body', 11, 'bold', '14px'), // .nav-link__title (mobile bottom nav)
    badge: textStyle('body', 12, 'bold', '18px'), // .icon-bell::after (notification count)
    'detail-label': textStyle('body', 16, 'semibold', '24px'), // My Details .text-bold.label
    'detail-value': textStyle('body', 16, 'regular', '24px'), // My Details .form-txt
    'link-accent': textStyle('body', 16, 'regular', 1.38), // .orange-link
    'link-row-title': textStyle('main', 16, 'bold', '22px'), // .my-card .header-card
    'link-row-text': textStyle('body', 15, 'light', '22.5px'), // .my-card .content-card
    'banner-text': textStyle('body', 20, 'regular', '32px'), // .banner-block__text
    'icon-list': textStyle('body', 16, 'semibold', '24px'), // .icon-with-text-block__text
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
    // On brand (purple) backgrounds, from the One Account login.
    // inverse = .btn--white, inverse-outline = .btn--ghost-white.
    'button-inverse': global.shades.white,
    'button-inverse-hover': global.neutral['neutral-200'],
    'button-inverse-pressed': global.neutral['neutral-400'],
    'button-inverse-outline': global.shades.white,
    'button-inverse-outline-hover': global.shades.white,
  },

  // Text links, from the One Account login.
  // default = .login-register-link, subtle = .link--secondary.bold,
  // inverse = .login-resources-link (on brand backgrounds).
  link: {
    'link-default': global.primary['pink-extended']['pink-700'],
    'link-subtle': global.primary.misc['misc-secondary'],
    'link-inverse': global.shades.white,
    // accent = .orange-link ("Missed a payment? Pay now")
    'link-accent': global.secondary.orange['orange-600'],
  },

  // Dialog (UAT .modal-content)
  modal: {
    'modal-surface': global.shades.white,
    'modal-title': global.primary['purple-extended']['purple-900'],
    'modal-text': global.tertiary['tertiary-1']['900'],
    'modal-close': global.tertiary['tertiary-1']['900'],
    'modal-close-hover': global.primary['pink-extended']['pink-700'],
  },

  // Summary link on brand backgrounds (UAT .my-card)
  linkrow: {
    'linkrow-border': global.alpha['white-25'],
    'linkrow-text': global.shades.white,
    'linkrow-count': global.primary['pink-extended']['pink-800'],
    'linkrow-caret': global.secondary.orange['orange-600'],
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
    'icon-social': global.primary['off-palette']['lilac-light'],
  },

  // Header, tab bar and More menu (UAT .navigation-header, .footer-navigation)
  nav: {
    'nav-surface': global.shades.white,
    'nav-link': global.primary['purple-extended']['purple-900'],
    'nav-link-active': global.primary['pink-extended']['pink-700'],
    'nav-link-muted': global.tertiary['tertiary-1']['600'],
    'nav-indicator': global.primary['purple-extended']['purple-100'],
    'nav-action-surface': global.tertiary['tertiary-2']['100'],
    'nav-badge': global.primary['pink-extended']['pink-700'],
  },
  focus: {
    focus: global.primary.blue['blue-03'],
    // Focus outline on brand backgrounds (UAT --eg-misc-white)
    'focus-inverse': global.shades.white,
  },

  /**
   * Form field roles (Input, Select, Textarea), from the Energia input
   * component. The library binds primitives directly there, so these roles
   * follow the `button/*` naming. Hover and focus are not drawn in the
   * library: hover steps the border to neutral-500 and focus reuses
   * focus/focus. The library's error red is unbound #EF4444, i.e. red500.
   */
  // Measured on UAT. The default field is the account form input
  // (.base-form .input); `prominent` is the sign-in field (.form__input).
  // Hover and focus are UAT's sign-in pink: the account forms' focus ring
  // (pink-50) is too faint to see, so the sign-in one is used everywhere.
  input: {
    'input-surface': global.primary.mono.white,
    'input-surface-disabled': global.neutral['neutral-100'],
    'input-border': global.neutral['neutral-300'],
    'input-border-prominent': global.tertiary['tertiary-1']['400'],
    // Hover, focus, label and error follow UAT's .form__input-wrapper inputs:
    // --eg-primary2-700 border on hover and outline on focus, #333 label, and
    // --eg-misc-validation for errors.
    'input-border-hover': global.primary['pink-extended']['pink-700'],
    'input-border-focus': global.primary['pink-extended']['pink-700'],
    'input-border-error': global.primary.misc['misc-validation'],
    'input-label': global.tertiary['tertiary-1'][900],
    'input-text': global.neutral['neutral-800'],
    // UAT leaves placeholders to the browser (#757575); tertiary-1 600 is the
    // nearest palette grey.
    'input-placeholder': global.tertiary['tertiary-1']['600'],
    'input-text-disabled': global.neutral['neutral-400'],
    'input-helper': global.neutral['neutral-500'],
    'input-error': global.primary.misc['misc-validation'],
    'input-icon': global.neutral['neutral-600'],
    // Account switcher value, icon and chevron (UAT .custom-dropdown)
    'input-value-accent': global.primary['pink-extended']['pink-800'],
    'input-option-highlight': global.alpha['orange-highlight'],
    'input-label-inverse': global.shades.white,
  },

  // Inline notice (UAT .alert): border in the variant colour over a 10% tint
  alert: {
    'alert-primary-border': global.primary['pink-extended']['pink-700'],
    'alert-primary-surface': global.alpha['pink-700-10'],
    'alert-secondary-border': global.secondary.orange['orange-600'],
    'alert-secondary-surface': global.alpha['orange-600-10'],
    'alert-text': global.tertiary['tertiary-1']['900'],
    'alert-title': global.primary['off-palette']['purple-alert'],
    'alert-shadow': global.alpha['black-30'],
  },

  // Count badge (UAT .notification::after)
  badge: {
    'badge-surface': global.primary['pink-extended']['pink-700'],
    'badge-text': global.shades.white,
  },

  // Filter chips (UAT .filter--primary / .filter--white)
  filter: {
    'filter-primary': global.primary['pink-extended']['pink-700'],
    'filter-primary-active-text': global.shades.white,
    'filter-inverse': global.shades.white,
    'filter-inverse-active-text': global.primary['purple-extended']['purple-900'],
    'filter-label': global.primary['off-palette']['black-soft'],
  },

  // Data table (UAT .table--white on My Bills, Letters, Payments)
  table: {
    'table-border': global.primary['off-palette']['purple-border'],
    'table-head-surface': global.neutral['neutral-200'],
    'table-head-text': global.neutral['neutral-600'],
    'table-row-surface': global.shades.white,
    'table-row-border': global.primary['purple-extended']['purple-100'],
    'table-text': global.primary['purple-extended']['purple-900'],
    'table-unread': global.primary['pink-extended']['pink-700'],
    'table-toolbar-border': global.neutral['neutral-200'],
  },

  // Content blocks (UAT CMS blocks: banner, mini cards, FAQs, icon lists, promo)
  content: {
    'banner-surface': global.neutral['neutral-100'],
    'banner-title': global.primary['purple-extended']['purple-900'],
    'banner-text': global.neutral['neutral-600'],
    'minicard-surface': global.primary['purple-extended']['purple-800'],
    'minicard-text': global.shades.white,
    'section-title': global.primary['purple-extended']['purple-900'],
    'section-title-inverse': global.shades.white,
    'faq-surface': global.neutral['neutral-100'],
    'faq-text': global.neutral['neutral-600'],
    'faq-icon': global.secondary.orange['orange-600'],
    'iconlist-text': global.tertiary['tertiary-1']['900'],
    'promo-surface': global.shades.white,
  },

  // Folder tabs (UAT .swipe-tab on the billing dashboard)
  tabs: {
    'tab-surface': global.shades.white,
    'tab-surface-inactive': global.primary['off-palette']['lilac-grey'],
    'tab-text': global.tertiary['tertiary-1']['900'],
    'tab-text-active': global.primary['pink-extended']['pink-800'],
  },

  // Section card (UAT .card on My Details)
  card: {
    'card-border': global.alpha['ink-18'],
    'card-shadow': global.primary['off-palette']['navy-shadow'],
    'card-header-surface': global.primary['off-palette']['blue-grey'],
    'card-title': global.primary['pink-extended']['pink-800'],
  },

  // Label / value pairs (UAT My Details)
  detail: {
    'detail-label': global.secondary.orange['orange-600'],
    'detail-value': global.primary['off-palette']['grey-dark'],
  },

  // Section menu (UAT .panel-selector on My Details)
  sidenav: {
    'sidenav-surface': global.shades.white,
    'sidenav-surface-hover': global.neutral['neutral-100'],
    'sidenav-surface-active': global.neutral['neutral-200'],
    'sidenav-text': global.tertiary['tertiary-1']['600'],
    'sidenav-text-active': global.primary['pink-extended']['pink-700'],
    'sidenav-caret': global.tertiary['tertiary-1']['900'],
  },

  // Site-wide message bar under the header (UAT .messagingblock)
  message: {
    'message-surface': global.primary['pink-extended']['pink-800'],
    'message-text': global.shades.white,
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

  shadows: global.shadows,
};

/** The semantic layer. Consumed by createTheme() in index.js. */
export const semantic = light;

/**
 * Smaller-screen overrides for `textStyle`, keyed by UAT breakpoint. Only the
 * properties UAT changes are listed. emit-tokens writes each set into
 * tokens.css as `@media (max-width: <breakpoint>)`, so a component using
 * `text-style()` resizes without a media query of its own.
 *
 * Headings and .paragraph step down below 1025px; the display, block titles,
 * .text-large and body step down below 1200px.
 */
export const textStyleResponsive = {
  [global.breakpoint['breakpoint-xl']]: {
    display: { size: global.fontSize['fontSize-42'], lineHeight: '50px', letterSpacing: '-1.26px' },
    'body-large': { size: global.fontSize['fontSize-16'] },
    'body-large-bold': { size: global.fontSize['fontSize-16'] },
    body: { size: global.fontSize['fontSize-18'] },
    'body-bold': { size: global.fontSize['fontSize-18'] },
    // .radio--custom label inherits the body size.
    option: { size: global.fontSize['fontSize-18'] },
  },
  [global.breakpoint['breakpoint-lg']]: {
    'heading-1': { size: global.fontSize['fontSize-28'], lineHeight: 1.29 },
    'heading-2': { size: global.fontSize['fontSize-22'], lineHeight: 1.27 },
    'heading-3': { size: global.fontSize['fontSize-18'] },
    'heading-4': { size: global.fontSize['fontSize-16'], lineHeight: 1.38 },
    // Not on UAT (.alert__title stays 22px): stepped down so heading-5 keeps
    // its place between heading-4 and heading-6 on smaller screens.
    'heading-5': { size: global.fontSize['fontSize-15'], lineHeight: '20px' },
    'heading-6': { size: global.fontSize['fontSize-14'] },
    'body-paragraph': { size: global.fontSize['fontSize-16'], lineHeight: 1.38 },
    'body-paragraph-bold': { size: global.fontSize['fontSize-16'], lineHeight: 1.38 },
    accordion: { size: global.fontSize['fontSize-16'] },
  },
};
