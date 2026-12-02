'use client';

import { Grid, Stack, Story } from '../kit';
import { useTheme } from '@/theme/ThemeProvider';
import styles from './token.module.scss';

const colorTokenPaths = [
  'background.canvas',
  'background.subtle',
  'background.sunken',
  'border.default',
  'text.primary',
  'text.muted',
  'accent.default',
  'accent.hover',
  'state.focusBorder',
  'state.selectedSurface',
  'feedback.success.solid',
  'feedback.warning.solid',
  'feedback.danger.solid',
  'feedback.info.solid',
];

// Where each role was found on the One Account UAT pages, in token order.
const backgroundUsage = {
  'background-brand-deep': 'Deeper brand sections (box--primary-dark)',
  'background-brand': 'Signed-in page canvas and footer',
  'background-subtle': 'Full-bleed banner with no image (Renew)',
  'background-default': 'Header band and light pages',
  'background-scrim': 'Behind a modal',
};

const surfaceUsage = {
  'surface-brand-sunken': 'Data box, darker than the canvas',
  'surface-brand-inset': 'Help topic tiles',
  'surface-brand-raised': 'Mini cards (Renew)',
  'surface-brand-raised-strong': 'Half-hourly download panel',
  'surface-brand-translucent': 'Table rows on brand',
  'surface-brand-translucent-strong': 'Table header on brand',
  'surface-brand-tab': 'Inactive tab on brand',
  'surface-default': 'Cards, modals, nav drawer, inputs',
  'surface-subtle': 'FAQ items, inset panels',
  'surface-muted': 'Sign-out and icon buttons',
  'surface-card-header': 'Card headers (My Details)',
  'surface-strong': 'Table headers, selected panel, hover',
  'surface-accent': 'Icon chips',
};

// Where each text role was found on UAT, and the background it sits on there.
const textUsage = {
  'text-strong': ['Page and section titles, balances, emphasised figures', 'light'],
  'text-default': ['Default copy: nav drawer, alerts, form labels, unstyled text', 'light'],
  'text-soft': ['Table rows, card bodies, meter readings', 'light'],
  'text-secondary': ['Banner copy, FAQ items, table headers', 'light'],
  'text-subtle': ['Panel selector titles, bottom nav labels', 'light'],
  'text-heading': ['Headings, modal titles, nav links', 'light'],
  'text-brand': ['Tabs, accordion headers, guide links', 'light'],
  'text-alert-title': ['Alert titles, notification subjects', 'light'],
  'text-accent': ['Active nav, pink links, ghost buttons', 'light'],
  'text-accent-strong': ['Card titles, account selector', 'light'],
  'text-link': ['Default links, list bullets, detail labels', 'light'],
  'text-on-brand': ['Everything on the brand canvas; filled Button labels', 'brand'],
  'text-on-colour': ['Figma value, unused: Button now uses text-on-brand', 'colour'],
  'text-on-colour-disabled': ['Library Button disabled label (Figma)', 'colour'],
  'text-placeholder': ['Form placeholders', 'light'],
  'text-disabled': ['Disabled buttons and controls', 'light'],
  'text-error': ['Validation messages', 'light'],
};

// Where each text style comes from on UAT, in token order.
const textStyleSource = {
  display: 'Banner header',
  'heading-1': 'h1, page titles',
  'heading-2': 'h2, block section titles',
  'heading-3': 'h3',
  'heading-4': 'h4, modal and drawer titles',
  'heading-5': 'Alert titles',
  'heading-6': 'h5',
  'body-large': '.text-large',
  'body-paragraph': '.paragraph',
  body: 'Body copy, table cells, links',
  'body-small': '.text-small, alert messages, breadcrumbs',
  'body-large-bold': 'Card titles (was title-card)',
  'body-paragraph-bold': 'Card header titles (was title-card-header)',
  label: 'Form labels',
  nav: 'Header and drawer nav',
  button: 'Buttons',
  'button-small': 'Small buttons',
  link: 'Footer links',
  'table-header': 'Table headers',
  caption: 'Mobile bottom nav labels',
};

/** "56px / 66px" for a style, with any smaller-screen change after it. */
function describeTextStyle(name, style, responsive) {
  const spec = (s) => `${s.size} / ${s.lineHeight}${s.letterSpacing && s.letterSpacing !== 'normal' ? ` · ${s.letterSpacing}` : ''}`;
  const desktop = `${spec(style)} · ${style.weight}`;
  const step = Object.entries(responsive ?? {}).find(([, styles]) => styles[name]);
  if (!step) return desktop;
  const [breakpoint, styles] = step;
  const change = styles[name];
  return `${desktop} → ${spec({ ...style, ...change })} below ${parseFloat(breakpoint) + 0.02}px`;
}

/** Reads a dotted path off the resolved semantic colours. */
const read = (colors, path) => path.split('.').reduce((value, key) => value?.[key], colors);

export default function TokenStories() {
  const theme = useTheme();

  const spacingScale = Object.entries(theme.global.spacing).filter(([key]) => key !== 'none');
  const radiiScale = Object.entries(theme.global.radii).filter(([key]) => key !== 'none');

  const { background, surface } = theme.semantic;
  const surfaceEntries = Object.entries(surface);
  const brandSurfaces = surfaceEntries.filter(([name]) => name.startsWith('surface-brand'));
  const lightSurfaces = surfaceEntries.filter(([name]) => !name.startsWith('surface-brand'));

  const roleRow = ([name, value], usage) => (
    <div key={name} className={styles.roleRow}>
      <div className={styles.roleChip} style={{ background: value }} />
      <span className={styles.roleName}>{name}</span>
      <span className={styles.roleValue}>{value}</span>
      <span className={styles.roleUsage}>{usage[name]}</span>
    </div>
  );

  return (
    <>
      <Story
        title="Backgrounds"
        description="The full-bleed layer a page or band sits on, ordered from furthest back to closest to the viewer."
      >
        <div className={styles.roleList}>{Object.entries(background).map((entry) => roleRow(entry, backgroundUsage))}</div>
      </Story>

      <Story
        title="Surfaces on brand"
        description="Containers placed on background-brand, from sunken to raised. Shown on the brand canvas so the translucent steps read as they do on the site."
      >
        <div className={styles.roleList} data-on="brand" style={{ background: background['background-brand'] }}>
          {brandSurfaces.map((entry) => roleRow(entry, surfaceUsage))}
        </div>
      </Story>

      <Story
        title="Surfaces on light"
        description="Containers placed on background-default or background-subtle: the base card first, then its tints and states."
      >
        <div className={styles.roleList}>{lightSurfaces.map((entry) => roleRow(entry, surfaceUsage))}</div>
      </Story>

      <Story
        title="Text"
        description="Ordered by the background the text sits on, then from strongest to weakest. Each sample is drawn on the background UAT uses it on."
      >
        <div className={styles.roleList}>
          {Object.entries(theme.semantic.text).map(([name, value]) => {
            const [usage, on] = textUsage[name] ?? ['', 'light'];
            const sampleBg = {
              light: background['background-default'],
              brand: background['background-brand'],
              colour: theme.semantic.button['button-primary'],
            }[on];
            return (
              <div key={name} className={styles.roleRow}>
                <div className={styles.textSample} style={{ background: sampleBg, color: value }}>
                  Aa
                </div>
                <span className={styles.roleName}>{name}</span>
                <span className={styles.roleValue}>{value}</span>
                <span className={styles.roleUsage}>{usage}</span>
              </div>
            );
          })}
        </div>
      </Story>

      <Story
        title="Text styles"
        description="The UAT type scale, largest to smallest within each group: display and headings in Locator-Bold, then block titles, body and UI text in Nunito. Samples resize at UAT's breakpoints, so narrow the window to see the smaller sizes."
      >
        <div className={styles.typeList}>
          {Object.entries(theme.semantic.textStyle).map(([name, style]) => (
            <div key={name} className={styles.typeRow}>
              <div className={styles.typeMeta}>
                <span className={styles.roleName}>{name}</span>
                <span className={styles.roleValue}>{describeTextStyle(name, style, theme.textStyleResponsive)}</span>
                <span className={styles.roleUsage}>{textStyleSource[name]}</span>
              </div>
              <p
                className={styles.typeSample}
                style={{
                  fontFamily: `var(--semantic-textStyle-${name}-family)`,
                  fontSize: `var(--semantic-textStyle-${name}-size)`,
                  fontWeight: `var(--semantic-textStyle-${name}-weight)`,
                  lineHeight: `var(--semantic-textStyle-${name}-lineHeight)`,
                  letterSpacing: `var(--semantic-textStyle-${name}-letterSpacing)`,
                }}
              >
                Manage your energy account
              </p>
            </div>
          ))}
        </div>
      </Story>

      <Story
        title="Semantic colours"
        description="The library's general colour roles, read by components alongside the Energia roles above."
      >
        <div className={styles.swatchGrid}>
          {colorTokenPaths.map((path) => (
            <div key={path} className={styles.swatch}>
              <div className={styles.swatchChip} style={{ background: read(theme.semantic.colors, path) }} />
              <span className={styles.swatchName}>{path}</span>
            </div>
          ))}
        </div>
      </Story>

      <Story
        title="Interaction states"
        description="The tokens that keep a focused Input identical to a focused Select, Tab or Checkbox."
      >
        <div className={styles.swatchGrid}>
          {Object.entries(theme.semantic.colors.state).map(([name, value]) => (
            <div key={name} className={styles.swatch}>
              <div className={styles.swatchChip} style={{ background: value }} />
              <span className={styles.swatchName}>state.{name}</span>
            </div>
          ))}
        </div>
      </Story>

      <Story
        title="Dispersion"
        description="Decorative accents for the backdrops behind glass surfaces. Never used for interactive states — hover comes from the state tokens above."
      >
        <div className={styles.swatchGrid}>
          {Object.entries(theme.semantic.colors.dispersion).map(([name, value]) => (
            <div key={name} className={styles.swatch}>
              <div className={styles.swatchChip} style={{ background: value }} />
              <span className={styles.swatchName}>dispersion.{name}</span>
            </div>
          ))}
        </div>
      </Story>

      <Story title="Spacing scale">
        <Stack $gap="sm">
          {spacingScale.map(([name, value]) => (
            <div key={name} className={styles.scaleRow}>
              <span className={styles.scaleLabel}>
                {name} · {value}
              </span>
              <div className={styles.scaleBar} style={{ width: value }} />
            </div>
          ))}
        </Stack>
      </Story>

      <Story title="Radii">
        <Grid $min="7rem">
          {radiiScale.map(([name, value]) => (
            <Stack key={name} $gap="sm">
              <div
                style={{
                  height: '3.5rem',
                  borderRadius: value,
                  background: theme.semantic.colors.accent.subtle,
                  border: `1px solid ${theme.semantic.colors.accent.border}`,
                }}
              />
              <span className={styles.scaleLabel}>
                {name} · {value}
              </span>
            </Stack>
          ))}
        </Grid>
      </Story>
    </>
  );
}
