'use client';

import { Tabs } from '@/components/ui';
import { Hint, PropsTable, Story } from '../kit';

const items = [
  {
    id: 'overview',
    label: 'Overview',
    content: 'Tabs keep related views in one place. Use the arrow keys to move between them.',
  },
  {
    id: 'activity',
    label: 'Activity',
    content: 'The active tab is the only one in the tab order — a roving tabindex.',
  },
  {
    id: 'settings',
    label: 'Settings',
    content: 'Each panel is linked to its tab for screen readers.',
  },
  { id: 'billing', label: 'Billing', content: 'Not reachable.', disabled: true },
];

const dashboardItems = [
  { id: 'billing', label: 'Billing', content: 'Account summary, balance and the latest bill.' },
  { id: 'estimate', label: 'Estimate Usage', content: 'Estimate your next bill from a meter reading.' },
];

export const heroControls = {
  variant: { type: 'select', options: ['folder', 'underline', 'pill'], default: 'folder' },
  panel: { type: 'boolean', default: true },
};

export function Hero({ variant, panel }) {
  const source = variant === 'folder' ? dashboardItems : items;
  const shown = panel ? source : source.map(({ content, ...rest }) => rest);

  return (
    <div style={{ width: '100%' }}>
      {/* Remount on variant change so the indicator measures the new strip */}
      <Tabs key={variant} items={shown} variant={variant} />
    </div>
  );
}

export default function TabsStories() {
  return (
    <>
      <Story
        title="Folder"
        description="UAT's billing dashboard tabs (the default): a centred 550px strip of equal tabs on a white panel, the inactive tab in lilac grey."
        surface="brand"
      >
        <Tabs items={dashboardItems} variant="folder" />
      </Story>

      <Story
        title="Underline"
        description="The indicator uses the selected-border token, and unselected tabs take the shared hover tint."
      >
        <Tabs items={items} variant="underline" />
        <Hint>
          <span>
            One indicator travels to the selected tab rather than each tab drawing its own, on the
            shared <code>travel</code> gesture. Keyboard: <kbd>←</kbd> <kbd>→</kbd> move,{' '}
            <kbd>Home</kbd> <kbd>End</kbd> jump.
          </span>
        </Hint>
      </Story>

      <Story title="Pill" description="The same travelling indicator, rendered as a raised pill.">
        <Tabs items={items} variant="pill" />
      </Story>

      <Story
        title="Controlled"
        description="Pass value and onChange to drive the selection from outside."
      >
        <Tabs items={items} variant="underline" value="activity" onChange={() => {}} />
      </Story>

      <PropsTable
        rows={[
          {
            name: 'items',
            type: '{ id, label, content?, disabled? }[]',
            default: '[]',
            description: 'The tabs and their panels.',
          },
          {
            name: 'variant',
            type: "'folder' | 'underline' | 'pill'",
            default: "'folder'",
            description: 'Indicator treatment.',
          },
          { name: 'value', type: 'string', description: 'Controlled active tab id.' },
          {
            name: 'defaultValue',
            type: 'string',
            description: 'Starting tab id when uncontrolled. Defaults to the first enabled tab.',
          },
          {
            name: 'onChange',
            type: '(id: string) => void',
            description: 'Fired with the newly selected tab id.',
          },
        ]}
      />
    </>
  );
}
