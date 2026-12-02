'use client';

import { LinkRow } from '@/components/ui';
import { PropsTable, Stack, Story } from '../kit';

// Placeholder amounts, dates and letter titles
export function Hero() {
  return (
    <div style={{ width: '22rem', maxWidth: '100%', padding: '1.25rem', background: 'var(--semantic-background-background-brand)', borderRadius: 8 }}>
      <LinkRow href="#" title="My bills" detail="Latest bill: €229.21 - 30/06/2026" count={4} countLabel="new bills" />
    </div>
  );
}

export default function LinkRowStories() {
  return (
    <>
      <Story
        title="Dashboard summary"
        description="UAT's mobile billing dashboard: each row links to a section, with the latest item and an unread count."
        surface="brand"
      >
        <Stack $gap="md" style={{ maxWidth: '22rem' }}>
          <LinkRow href="#" title="My bills" detail="Latest bill: €229.21 - 30/06/2026" count={4} countLabel="new bills" />
          <LinkRow href="#" title="My letters" detail="Latest letter: Thank you for renewing - 10/02/2026" count={3} countLabel="new letters" />
          <LinkRow href="#" title="My payments" detail="Last payment: €120.00 - 02/06/2026" />
        </Stack>
      </Story>

      <PropsTable
        rows={[
          { name: 'title', type: 'string', description: 'Section name.' },
          { name: 'detail', type: 'ReactNode', description: 'One line under the title.' },
          { name: 'count', type: 'number', default: '0', description: 'Unread count; hidden at 0.' },
          { name: 'countLabel', type: 'string', default: "'new'", description: 'Screen reader text after the count.' },
          { name: 'as', type: 'ElementType', default: "'a'", description: 'Element to render.' },
        ]}
      />
    </>
  );
}
