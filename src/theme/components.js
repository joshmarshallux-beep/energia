import { global } from './global';

/**
 * LAYER 3 — COMPONENT TOKENS
 *
 * Per-component values, built from the primitives and the resolved semantic
 * tokens for the active mode. Equivalent to a "Components" variable collection
 * in Figma.
 *
 * Rule of thumb used throughout this library:
 *   - GEOMETRY (height, padding, radius) lives here.
 *   - COLOUR comes from semantic tokens at the point of use.
 *   - TYPE comes from the semantic text styles: a stylesheet uses
 *     `@include text-style(name)`, so no component sets its own font size.
 *
 * That split is deliberate: it means a rebrand touches semantic.js only, while
 * a density/shape change touches this file only.
 *
 * @param {object} semantic - the resolved semantic token set for the current mode
 */
export function createComponents(semantic) {
  /**
   * Shared "field" tokens. Input, Textarea, Select and SearchBar all read from
   * this one object, which is what keeps them pixel-identical to each other.
   */
  /**
   * Energia field: md is UAT's account form input (48px, 16px padding, 4px
   * radius). sm and lg step down and up from it. Text is the UAT `input`
   * text style at every size. `prominent` is UAT's sign-in field.
   */
  const field = {
    radius: global.radii.sm,
    borderWidth: global.borderWidths.thin,
    gap: global.spacing.md,
    sizes: {
      sm: {
        height: '2.75rem', // 44px
        paddingX: global.spacing.md,
        iconSize: global.sizes.icon.lg,
      },
      md: {
        height: '3rem', // 48px
        paddingX: global.spacing.lg,
        iconSize: '1.5rem', // 24px
      },
      lg: {
        height: '3.5rem', // 56px
        paddingX: '1.25rem', // 20px
        iconSize: '1.5rem', // 24px
      },
    },
    // UAT custom-dropdown chevron
    chevronSize: '1.25rem', // 20px
    // variant="prominent": the sign-in field (UAT .form__input), 53px
    prominent: {
      height: '3.3125rem', // 53px
      paddingX: global.spacing.lg,
      radius: '0.3125rem', // 5px
      iconSize: '1.5rem', // 24px
    },
    // Ring outside the border on focus (UAT: 2px outline), drawn with
    // box-shadow so it does not shift layout.
    focus: {
      width: global.borderWidths.thick,
    },
    label: {
      gap: global.spacing.xs,
    },
    help: {
      gap: global.spacing.xs,
    },
  };

  return {
    field,

    /**
     * Energia button: size comes from padding (sm = Small, md = Regular,
     * lg = Large), `height` is the resulting box, used as a floor and for
     * iconOnly. Label is 20px line height at every size.
     */
    button: {
      radius: '0.3125rem', // 5px
      borderWidth: global.borderWidths.thin,
      gap: '0.375rem', // 6px
      sizes: {
        sm: {
          height: '2.25rem', // 36px
          paddingX: global.spacing.md,
          paddingY: global.spacing.sm,
          iconSize: global.sizes.icon.sm,
        },
        md: {
          height: '2.75rem', // 44px
          paddingX: '1.125rem', // 18px
          paddingY: global.spacing.md,
          iconSize: global.sizes.icon.md,
        },
        lg: {
          height: '3rem', // 48px
          paddingX: '1.25rem', // 20px
          paddingY: '0.875rem', // 14px
          iconSize: '1.125rem', // 18px
        },
      },
      focus: {
        offset: global.spacing.xs,
        width: global.borderWidths.thick,
        radius: global.radii.md,
      },
      loading: {
        dotSize: '0.5rem',
        gap: '0.375rem',
      },
      /*
       * Label and icon colour per variant and state: the one deliberate
       * exception to "colour comes from semantic tokens at the point of use".
       * Code and Figma both read these, so a button's label and its icons
       * cannot drift apart or away from each other. States not listed reuse
       * the variant's base colour (focus and loading keep the label colour;
       * disabled is shared across every variant).
       */
      foreground: {
        primary: semantic.text['text-on-brand'],
        secondary: semantic.text['text-on-brand'],
        tertiary: semantic.button['button-tertiary'],
        tertiaryHover: semantic.button['button-tertiary-hover'],
        tertiaryPressed: semantic.button['button-tertiary-pressed'],
        ghost: semantic.colors.text.secondary,
        ghostHover: semantic.colors.text.primary,
        danger: semantic.colors.feedback.danger.onSolid,
        disabled: semantic.text['text-on-colour-disabled'],
        // On brand backgrounds
        inverse: semantic.text['text-accent-strong'],
        inverseOutline: semantic.text['text-on-brand'],
        inverseOutlineHover: semantic.text['text-heading'],
      },
      // shape="pill" (UAT .btn--rounded, the Sign In / Register switch)
      pillRadius: global.radii.full,
    },

    // Content blocks (UAT CMS blocks)
    content: {
      maxWidth: '68.75rem', // 1100px
      paddingX: '1.25rem', // 20px
      sectionPaddingY: '5rem', // 80px
      sectionGap: '2.5rem', // 40px
    },
    banner: {
      paddingTop: '8.375rem', // 134px
      paddingBottom: '5rem', // 80px
      gap: global.spacing.lg, // 16px
      buttonGap: global.spacing.md, // 12px
    },
    miniCard: {
      radius: global.radii.md, // 8px
      padding: global.spacing.xl, // 24px
      gap: global.spacing.sm, // 8px
      gridGap: '1.25rem', // 20px
    },
    faq: {
      maxWidth: '40.625rem', // 650px
      radius: global.radii.md, // 8px
      paddingY: global.spacing.xl, // 24px
      paddingX: '2.5rem', // 40px
      gap: global.spacing.md, // 12px
    },
    iconList: {
      gap: global.spacing.lg, // 16px
      iconSize: global.spacing.xl, // 24px
    },
    promo: {
      radius: global.radii.sm, // 4px
      padding: '2.5rem', // 40px
      gap: global.spacing.lg, // 16px
    },

    // Count badge (UAT .notification::after)
    badge: {
      size: '1.125rem', // 18px
      offset: '-6px', // overlaps its icon's top-right corner
    },

    // Filter chips (UAT .filter--primary)
    filter: {
      paddingX: global.spacing.lg, // 16px
      paddingY: global.spacing.sm, // 8px
      radius: '2.5rem', // 40px
      gap: global.spacing.sm, // 8px
    },

    // Data table (UAT .table--white)
    table: {
      radius: '0.3125rem', // 5px
      cellPadding: global.spacing.lg, // 16px
      firstCellPaddingLeft: global.spacing.xxxl, // 48px
      toolbarPaddingY: global.spacing.lg, // 16px
      toolbarPaddingX: global.spacing.xxxl, // 48px
      unreadSize: '0.625rem', // 10px
      unreadLeft: '1.375rem', // 22px
    },

    // Label / value grid (UAT My Details card body)
    detailList: {
      columnGap: '0.9375rem', // 15px
      rowGap: '1.5625rem', // 25px
    },

    // Section menu (UAT .panel-selectors)
    sideNav: {
      gap: global.spacing.sm, // 8px
      itemHeight: '3.5rem', // 56px
      paddingY: global.spacing.lg, // 16px
      paddingLeft: global.spacing.xl, // 24px
      paddingRight: global.spacing.lg, // 16px
      radius: global.radii.sm, // 4px
      iconSize: '1.25rem', // 20px
      iconGap: global.spacing.sm, // 8px
    },

    // One Account header (UAT .navigation-header)
    header: {
      maxWidth: '68.75rem', // 1100px
      paddingX: '1.25rem', // 20px
      paddingY: '1.75rem', // 28px
      logoWidth: '12rem', // 192px
      logoWidthMobile: '6.25rem', // 100px
      linkGap: global.spacing.xxl, // 32px
      linkIconGap: global.spacing.sm, // 8px
      iconSize: '1.75rem', // 28px
      actionSize: '2.75rem', // 44px
      badgeSize: '1.125rem', // 18px
    },

    // Mobile tab bar (UAT .footer-navigation)
    tabBar: {
      height: '5.75rem', // 92px
      paddingX: global.spacing.sm,
      gap: global.spacing.sm,
      itemPaddingTop: global.spacing.lg, // 16px
      itemPaddingBottom: '1.25rem', // 20px
      itemGap: '0.375rem', // 6px
      iconSize: '1.125rem', // 18px
      indicatorPaddingX: global.spacing.md, // 12px
      indicatorPaddingY: global.spacing.xxs, // 2px
      indicatorRadius: '2.5rem', // 40px
    },

    // One Account footer (UAT .one-account-footer)
    footer: {
      maxWidth: '68.75rem', // 1100px
      paddingX: '1.25rem', // 20px
      paddingY: '2.5rem', // 40px
      linkGap: global.spacing.sm, // 8px
      socialSize: '2.5rem', // 40px
      socialGap: '0.3125rem', // 5px
    },

    card: {
      radius: global.radii.lg,
      borderWidth: global.borderWidths.thin,
      paddings: {
        sm: global.spacing.lg,
        md: global.spacing.xl,
        lg: global.spacing.xxl,
      },
      // variant="section": the My Details card (UAT .card)
      section: {
        radius: '0.234375rem', // 3.75px
        padding: '1.25rem', // 20px
        headerGap: global.spacing.sm, // 8px
        iconSize: global.spacing.xl, // 24px
        shadow: `0 2px 3px ${global.primary['off-palette']['navy-shadow']}`,
      },
      // variant="panel": the One Account login card (.login-form)
      panel: {
        radius: '0.3125rem', // 5px
        paddingX: global.spacing.xl, // 24px
        paddingY: global.spacing.xxl, // 32px
      },
    },

    tag: {
      radius: global.radii.full,
      borderWidth: global.borderWidths.thin,
      sizes: {
        sm: {
          height: '1.375rem',
          paddingX: global.spacing.sm,
          gap: global.spacing.xs,
        },
        md: {
          height: '1.75rem',
          paddingX: global.spacing.md,
          gap: global.spacing.xs,
        },
      },
    },

    // UAT .alert: 8px radius, 10px padding, 0 0 12px shadow
    alert: {
      radius: global.radii.md,
      borderWidth: global.borderWidths.thin,
      padding: '0.625rem', // 10px
      gap: '0.625rem',
      iconSize: global.sizes.icon.lg,
      closeSize: global.sizes.icon.md,
      shadow: `0 0 12px ${global.alpha['black-30']}`,
    },

    // UAT .messagingblock
    message: {
      paddingY: global.spacing.lg, // 16px
      paddingX: '0.625rem', // 10px
      gap: global.spacing.lg, // 16px
      closeSize: global.spacing.xxl, // 32px
      closeShadow: '1px 1px 4px rgba(0, 0, 0, 0.25)',
    },

    // UAT .modal-content. Below 1025px the dialog becomes a bottom sheet.
    modal: {
      radius: global.radii.md, // 8px
      dialogPadding: global.spacing.xl, // 24px clear of the viewport
      widths: {
        sm: '27.875rem', // 446px (.modal--insights)
        md: '35rem', // 560px
        lg: '47.5rem', // 760px
      },
      paddings: {
        sm: '4rem', // 64px
        mdY: global.spacing.xxxl, // 48px
        mdX: '2.5rem', // 40px
        lg: '4rem', // 64px
      },
      closeSize: global.spacing.xxxl, // 48px
      closeOffset: global.spacing.sm, // 8px
      footerGap: global.spacing.sm, // 8px
      footerPaddingTop: global.spacing.xxl, // 32px
      sheet: {
        topGap: '5.875rem', // 94px
        paddingTop: '2.5rem', // 40px
        paddingX: '1.25rem', // 20px
        paddingBottom: '1.875rem', // 30px
      },
    },

    // UAT .my-card summary link
    linkRow: {
      radius: global.radii.sm, // 4px
      borderWidth: global.borderWidths.thick, // 2px
      paddingY: '0.9375rem', // 15px
      paddingX: global.spacing.xl, // 24px (UAT reserves 60px each side for its icon font)
      countSize: '1.3125rem', // 21px
      caretSize: '0.75rem', // 12px
    },

    menu: {
      radius: global.radii.md,
      borderWidth: global.borderWidths.thin,
      padding: global.spacing.xs,
      maxHeight: '15rem',
      // Select's menu attaches under the field, as UAT's select2 dropdown
      attachedRadius: global.radii.sm,
      optionPadding: '0.375rem', // 6px
      option: {
        radius: global.radii.sm,
        paddingX: global.spacing.md,
        paddingY: global.spacing.sm,
      },
    },

    choice: {
      // Checkbox / Radio box
      sizes: {
        sm: { box: '1rem' },
        md: { box: '1.25rem' },
      },
      radius: global.radii.sm,
      borderWidth: global.borderWidths.thick,
      gap: global.spacing.sm,
    },

    // Energia radio (Checkbox component set, Type=Radio): 24px circle with a
    // 1px border, 13.09px selected dot and 12px gap. The label is the UAT
    // `option` text style. The library has one size; sm keeps the previous
    // 16px circle.
    radio: {
      sizes: {
        sm: { circle: '1rem' },
        md: { circle: '1.5rem' },
      },
      dot: '59.5%', // 13.09px dot inside the 22px area within the 1px border
      // Checkbox (Type=Multi-Select) uses the same tokens with a 2px box radius
      // and a 14x10 tick in the 24px box. No radii step is 2px, so it is set here.
      boxRadius: '0.125rem',
      check: '68.2%', // 15px exported tick (14px glyph plus stroke) in the 22px area within the 1px border
      borderWidth: global.borderWidths.thin,
      gap: global.spacing.md,
      focus: {
        width: global.borderWidths.thick,
        offset: global.spacing.xxs,
      },
    },

    switchControl: {
      sizes: {
        sm: { width: '2rem', height: '1.125rem', thumb: '0.875rem' },
        md: { width: '2.75rem', height: '1.5rem', thumb: '1.25rem' },
      },
      radius: global.radii.full,
      thumbRadius: global.radii.full,
      padding: '0.125rem',
      gap: global.spacing.sm,
    },

    tabs: {
      // variant="folder" (UAT .swipe-tabs)
      folder: {
        height: '3.4375rem', // 55px
        maxWidth: '34.375rem', // 550px
        radius: '0.3125rem', // 5px
      },
      gap: global.spacing.xs,
      indicatorWidth: global.borderWidths.thick,
      tab: {
        paddingX: global.spacing.lg,
        paddingY: global.spacing.md,
        radius: global.radii.md,
      },
    },

    tooltip: {
      radius: global.radii.sm,
      paddingX: global.spacing.md,
      paddingY: global.spacing.sm,
      maxWidth: '16rem',
      offset: global.spacing.sm,
    },

    // Energia molecule/accordion: each item is its own white card.
    accordion: {
      radius: global.radii.sm, // 4px
      gap: global.spacing.sm, // 8px between items (not drawn in the library)
      trigger: {
        paddingX: global.spacing.xl, // 24px
        paddingY: '1.25rem', // 20px
        gap: global.spacing.sm, // 8px
        iconSize: '1.5rem', // 24px
      },
      panel: {
        paddingX: '1.25rem', // 20px
        paddingY: global.spacing.xxl, // 32px
      },
    },

    spinner: {
      sizes: {
        sm: '0.875rem',
        md: '1.125rem',
        lg: '1.5rem',
      },
      borderWidth: global.borderWidths.thick,
    },
  };
}
