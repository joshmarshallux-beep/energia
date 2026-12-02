/**
 * The showcase index.
 *
 * Metadata only — no JSX — so this stays importable from Server Components
 * (the dynamic route uses it for `generateStaticParams` and page metadata).
 * The stories themselves are client components, mapped by slug in
 * StoryRenderer.jsx.
 *
 * Adding a component to the library means adding one entry here and one file
 * in ./stories.
 */

export const categories = [
  'Foundations',
  'Actions',
  'Forms',
  'Data display',
  'Feedback',
  'Navigation',
  'Overlay',
  'Layout',
  'Blocks',
];

export const registry = [
  {
    slug: 'tokens',
    name: 'Design tokens',
    category: 'Foundations',
    summary: 'The three-layer token system: colour, type, spacing and radii.',
  },
  {
    slug: 'icons',
    name: 'Icons',
    category: 'Foundations',
    summary: 'The Energia icon set, plus the login, social and fuel icons, matching the Figma Icons page.',
  },
  {
    slug: 'motion',
    name: 'Motion & materials',
    category: 'Foundations',
    summary: 'Curves, gestures, amplitude families, and the glass material.',
  },
  {
    slug: 'webgl',
    name: 'WebGL',
    category: 'Foundations',
    summary: 'A live square of every shader built in the shader lab.',
  },
  {
    slug: 'button',
    name: 'Button',
    category: 'Actions',
    summary: 'UAT buttons: primary, secondary, tertiary and the inverse pair for brand backgrounds, in three sizes and a pill shape.',
  },
  {
    slug: 'link',
    name: 'Link',
    category: 'Actions',
    summary: 'Inline text links: default, subtle, inverse and the orange accent.',
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    category: 'Actions',
    summary: 'Indeterminate loading indicator that inherits currentColor.',
  },
  {
    slug: 'field',
    name: 'Field',
    category: 'Forms',
    summary: 'The shared label and help-text chrome every form control composes.',
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'Forms',
    summary: 'UAT text field: the account form style and the prominent sign-in style.',
  },
  {
    slug: 'password-input',
    name: 'PasswordInput',
    category: 'Forms',
    summary: 'Password field with a padlock icon and a Show / Hide toggle.',
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: 'Forms',
    summary: 'Multi-line text field sharing the Input surface exactly.',
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'Forms',
    summary: 'UAT dropdown with an attached menu; the accent tone is the account switcher.',
  },
  {
    slug: 'searchbar',
    name: 'SearchBar',
    category: 'Forms',
    summary: 'A search-shaped Input with clear button and Enter to search.',
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Forms',
    summary: 'Binary choice with an indeterminate state.',
  },
  {
    slug: 'radio',
    name: 'Radio',
    category: 'Forms',
    summary: 'Mutually exclusive options, individually or as a group.',
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Forms',
    summary: 'On/off toggle for settings that apply immediately.',
  },
  {
    slug: 'slider',
    name: 'Slider',
    category: 'Forms',
    summary: 'Single-thumb range slider for selecting a numeric value.',
  },
  {
    slug: 'toggle-group',
    name: 'ToggleGroup',
    category: 'Forms',
    summary: 'UAT filter chips, e.g. the year filter, for light and brand backgrounds.',
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'Data display',
    summary: 'Surfaces for grouping content, including the My Details section card and the login panel.',
  },
  {
    slug: 'detail-list',
    name: 'DetailList',
    category: 'Data display',
    summary: 'Label and value pairs in a grid, from My Details.',
  },
  {
    slug: 'table',
    name: 'Table',
    category: 'Data display',
    summary: 'UAT bills table with a filter toolbar and unread rows.',
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'Data display',
    summary: 'UAT count badge that sits on the corner of an icon.',
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: 'Data display',
    summary: 'Collapsible sections that expand to their content height.',
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'Data display',
    summary: 'User or entity image with an initials fallback and status dot.',
  },
  {
    slug: 'avatar-group',
    name: 'AvatarGroup',
    category: 'Data display',
    summary: 'Stacked avatars with an overflow +N indicator.',
  },
  {
    slug: 'tag',
    name: 'Tag',
    category: 'Data display',
    summary: 'Compact status and category labels in six variants.',
  },
  {
    slug: 'divider',
    name: 'Divider',
    category: 'Data display',
    summary: 'Horizontal or vertical separator with optional label.',
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: 'Data display',
    summary: 'Pulsing placeholder shapes for content that is still loading.',
  },
  {
    slug: 'empty-state',
    name: 'EmptyState',
    category: 'Data display',
    summary: 'Placeholder with icon, message and CTA for empty lists.',
  },
  {
    slug: 'progress',
    name: 'Progress',
    category: 'Data display',
    summary: 'Determinate or indeterminate linear progress bar.',
  },
  {
    slug: 'stepper',
    name: 'Stepper',
    category: 'Data display',
    summary: 'Multi-step wizard indicator showing progress through a sequence.',
  },
  {
    slug: 'alert',
    name: 'Alert',
    category: 'Feedback',
    summary: 'UAT inline notices in pink and orange, with an optional title and close.',
  },
  {
    slug: 'message-bar',
    name: 'MessageBar',
    category: 'Feedback',
    summary: 'UAT site-wide pink message under the header.',
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: 'Feedback',
    summary: 'Transient auto-dismissing notification messages.',
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Feedback',
    summary: 'Short label on hover and keyboard focus, in four placements.',
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    summary: 'UAT folder tabs, plus the underline and pill styles.',
  },
  {
    slug: 'side-nav',
    name: 'SideNav',
    category: 'Navigation',
    summary: 'Section menu beside page content, from My Details.',
  },
  {
    slug: 'link-row',
    name: 'LinkRow',
    category: 'Navigation',
    summary: 'Summary link on brand backgrounds, from the mobile billing dashboard.',
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'Navigation',
    summary: 'A trail of links showing the current page hierarchy.',
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    category: 'Navigation',
    summary: 'Page navigation with ellipsis for long lists.',
  },
  {
    slug: 'modal',
    name: 'Modal',
    category: 'Overlay',
    summary: 'UAT dialog in three widths; a bottom sheet below 1025px.',
  },
  {
    slug: 'dropdown-menu',
    name: 'DropdownMenu',
    category: 'Overlay',
    summary: 'Contextual action list triggered by a button.',
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: 'Overlay',
    summary: 'Positioned content panel — richer than a Tooltip.',
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    category: 'Overlay',
    summary: 'Sliding panel from the left or right edge of the screen.',
  },
  {
    slug: 'command-palette',
    name: 'CommandPalette',
    category: 'Overlay',
    summary: '⌘K search and action bar with keyboard navigation.',
  },
  {
    slug: 'header',
    name: 'Header',
    category: 'Layout',
    summary: 'One Account top bar: logo, icon links, Rewards, More and notifications.',
  },
  {
    slug: 'tab-bar',
    name: 'TabBar',
    category: 'Layout',
    summary: 'Mobile bottom navigation that replaces the header links below 992px.',
  },
  {
    slug: 'footer',
    name: 'Footer',
    category: 'Layout',
    summary: 'One Account footer: legal links, rating slot, social icons and copyright.',
  },
  {
    slug: 'content-blocks',
    name: 'Content blocks',
    category: 'Blocks',
    summary: 'Banner, mini cards, FAQs, icon lists and the promo panel, from the UAT content pages.',
  },
];

/** Look up one entry by slug. */
export function getEntry(slug) {
  return registry.find((entry) => entry.slug === slug) ?? null;
}

/** The registry grouped into sidebar sections, in category order. */
export function getGroupedRegistry() {
  return categories
    .map((category) => ({
      category,
      entries: registry.filter((entry) => entry.category === category),
    }))
    .filter((group) => group.entries.length > 0);
}
