import { global } from './global';

/**
 * LAYER 3 — COMPONENT TOKENS
 *
 * Per-component values, built from the primitives and the resolved semantic
 * tokens for the active mode. Equivalent to a "Components" variable collection
 * in Figma.
 *
 * Rule of thumb used throughout this library:
 *   - GEOMETRY (height, padding, radius, font size) lives here.
 *   - COLOUR comes from semantic tokens at the point of use.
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
   * Energia field: md is the library's input (52px, 16px padding, 4px
   * radius, Nunito P2 16/26). sm and lg are not drawn in the library and
   * step down and up from it.
   */
  const field = {
    radius: global.radii.sm,
    borderWidth: global.borderWidths.thin,
    fontFamily: global.font['fontFamily-body'],
    fontWeight: global.fontWeight['fontWeight-regular'],
    fontSize: global.fontSizes.md,
    lineHeight: '1.625rem', // 26px, Paragraph/P2
    gap: global.spacing.md,
    sizes: {
      sm: {
        height: '2.75rem', // 44px
        paddingX: global.spacing.md,
        fontSize: global.fontSizes.sm,
        iconSize: global.sizes.icon.lg,
      },
      md: {
        height: '3.25rem', // 52px
        paddingX: global.spacing.lg,
        fontSize: global.fontSizes.md,
        iconSize: '1.5rem', // 24px
      },
      lg: {
        height: '3.5rem', // 56px
        paddingX: '1.25rem', // 20px
        fontSize: global.fontSizes.lg,
        iconSize: '1.5rem', // 24px
      },
    },
    // Extra ring outside the border on focus, so the edge reads as 2px
    // without shifting layout.
    focus: {
      width: global.borderWidths.thin,
    },
    label: {
      gap: global.spacing.xs,
      fontFamily: global.font['fontFamily-body'],
      fontSize: global.fontSizes.md,
      fontWeight: global.fontWeight['fontWeight-bold'],
      lineHeight: global.lineHeights.tight, // 120%, label/label-m-bold
    },
    help: {
      gap: global.spacing.xs,
      fontFamily: global.font['fontFamily-body'],
      fontSize: global.fontSizes.xs,
      lineHeight: global.lineHeights.normal, // 150%, body/body-xs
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
      fontFamily: global.font['fontFamily-main'],
      fontWeight: global.fontWeight['fontWeight-bold'],
      lineHeight: '1.25rem', // 20px
      letterSpacing: '-0.02em',
      gap: '0.375rem', // 6px
      sizes: {
        sm: {
          height: '2.25rem', // 36px
          paddingX: global.spacing.md,
          paddingY: global.spacing.sm,
          fontSize: global.fontSizes.sm,
          iconSize: global.sizes.icon.sm,
        },
        md: {
          height: '2.75rem', // 44px
          paddingX: '1.125rem', // 18px
          paddingY: global.spacing.md,
          fontSize: global.fontSizes.sm,
          iconSize: global.sizes.icon.md,
        },
        lg: {
          height: '3rem', // 48px
          paddingX: '1.25rem', // 20px
          paddingY: '0.875rem', // 14px
          fontSize: global.fontSizes.md,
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
    },

    card: {
      radius: global.radii.lg,
      borderWidth: global.borderWidths.thin,
      paddings: {
        sm: global.spacing.lg,
        md: global.spacing.xl,
        lg: global.spacing.xxl,
      },
    },

    tag: {
      radius: global.radii.full,
      borderWidth: global.borderWidths.thin,
      fontWeight: global.fontWeights.medium,
      sizes: {
        sm: {
          height: '1.375rem',
          paddingX: global.spacing.sm,
          fontSize: global.fontSizes.xs,
          gap: global.spacing.xs,
        },
        md: {
          height: '1.75rem',
          paddingX: global.spacing.md,
          fontSize: global.fontSizes.sm,
          gap: global.spacing.xs,
        },
      },
    },

    alert: {
      radius: global.radii.md,
      borderWidth: global.borderWidths.thin,
      padding: global.spacing.lg,
      gap: global.spacing.md,
      iconSize: global.sizes.icon.lg,
    },

    modal: {
      radius: global.radii.xl,
      padding: global.spacing.xl,
      gap: global.spacing.lg,
      widths: {
        sm: '22rem',
        md: '32rem',
        lg: '44rem',
      },
    },

    menu: {
      radius: global.radii.md,
      borderWidth: global.borderWidths.thin,
      padding: global.spacing.xs,
      maxHeight: '15rem',
      option: {
        radius: global.radii.sm,
        paddingX: global.spacing.md,
        paddingY: global.spacing.sm,
        fontSize: global.fontSizes.sm,
      },
    },

    choice: {
      // Checkbox / Radio box
      sizes: {
        sm: { box: '1rem', font: global.fontSizes.sm },
        md: { box: '1.25rem', font: global.fontSizes.md },
      },
      radius: global.radii.sm,
      borderWidth: global.borderWidths.thick,
      gap: global.spacing.sm,
    },

    // Energia radio (Checkbox component set, Type=Radio): 24px circle with a
    // 1px border, 13.09px selected dot, 12px gap and a Nunito Bold 16/150%
    // label. The library has one size; sm keeps the previous 16px circle.
    radio: {
      sizes: {
        sm: { circle: '1rem', font: global.fontSizes.sm },
        md: { circle: '1.5rem', font: global.fontSizes.md },
      },
      dot: '59.5%', // 13.09px dot inside the 22px area within the 1px border
      // Checkbox (Type=Multi-Select) uses the same tokens with a 2px box radius
      // and a 14x10 tick in the 24px box. No radii step is 2px, so it is set here.
      boxRadius: '0.125rem',
      check: '68.2%', // 15px exported tick (14px glyph plus stroke) in the 22px area within the 1px border
      borderWidth: global.borderWidths.thin,
      gap: global.spacing.md,
      fontFamily: global.font['fontFamily-body'],
      fontWeight: global.fontWeight['fontWeight-bold'],
      lineHeight: global.lineHeights.normal,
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
      gap: global.spacing.xs,
      indicatorWidth: global.borderWidths.thick,
      tab: {
        paddingX: global.spacing.lg,
        paddingY: global.spacing.md,
        fontSize: global.fontSizes.sm,
        fontWeight: global.fontWeights.medium,
        radius: global.radii.md,
      },
    },

    tooltip: {
      radius: global.radii.sm,
      paddingX: global.spacing.md,
      paddingY: global.spacing.sm,
      fontSize: global.fontSizes.xs,
      maxWidth: '16rem',
      offset: global.spacing.sm,
    },

    // Energia molecule/accordion: each item is its own white card.
    accordion: {
      radius: global.radii.sm, // 4px
      gap: global.spacing.sm, // 8px between items (not drawn in the library)
      fontFamily: global.font['fontFamily-body'],
      trigger: {
        paddingX: global.spacing.xl, // 24px
        paddingY: '1.25rem', // 20px
        gap: global.spacing.sm, // 8px
        fontSize: global.fontSizes.lg, // 18px
        fontWeight: global.fontWeight['fontWeight-bold'],
        lineHeight: '1.25rem', // 20px
        iconSize: '1.5rem', // 24px
      },
      panel: {
        paddingX: '1.25rem', // 20px
        paddingY: global.spacing.xxl, // 32px
        fontSize: global.fontSizes.md, // 16px
        lineHeight: global.lineHeights.normal, // 150%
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
