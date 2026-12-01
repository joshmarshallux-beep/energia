'use client';

import { useThemeMode } from '@/context/ThemeModeContext';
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

/** Reads a dotted path off the resolved semantic colours. */
const read = (colors, path) => path.split('.').reduce((value, key) => value?.[key], colors);

export default function TokenStories() {
  const theme = useTheme();
  const { mode } = useThemeMode();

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
        title="Semantic colours"
        description={`Resolved for the active mode (${mode}). Toggle the theme in the header and every value here — and every component in the library — resolves against the other mode.`}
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

      <Story title="Type scale" description="Semantic roles, not raw sizes.">
        <Stack $gap="md">
          {['display', 'heading', 'subheading', 'body', 'label', 'caption'].map((role) => (
            <div key={role} className={styles.scaleRow}>
              <span className={styles.scaleLabel}>{role}</span>
              <span
                style={{
                  fontSize: theme.semantic.typography[role].size,
                  fontWeight: theme.semantic.typography[role].weight,
                  lineHeight: theme.semantic.typography[role].lineHeight,
                }}
              >
                The quick brown fox
              </span>
            </div>
          ))}
        </Stack>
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
