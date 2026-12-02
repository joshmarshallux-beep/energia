'use client';

import { DetailList } from '@/components/ui';
import { PropsTable, Story } from '../kit';

const details = [
  { label: 'Name:', value: 'Jane Doe' },
  { label: 'Email address:', value: 'name@example.com' },
  { label: 'Mobile phone:' },
  { label: 'User name:', value: 'jdoe' },
  { label: 'Home phone:' },
  { label: 'Work phone:' },
];

export const heroControls = {
  columns: { type: 'select', options: ['1', '2', '3'], default: '3' },
};

export function Hero({ columns }) {
  return (
    <div style={{ width: '100%', maxWidth: '48rem' }}>
      <DetailList items={details} columns={Number(columns)} />
    </div>
  );
}

export default function DetailListStories() {
  return (
    <>
      <Story
        title="My Details"
        description="Orange label, value underneath. Three columns from 768px, one below. Empty values show a dash, as UAT does."
      >
        <DetailList items={details} />
      </Story>

      <Story title="Address" description="One column for longer values.">
        <DetailList columns={1} items={[{ label: 'Address:', value: '1 Example Street, Exampletown' }]} />
      </Story>

      <PropsTable
        rows={[
          { name: 'items', type: '{label, value?}[]', default: '[]', description: 'Pairs; a missing value shows "-".' },
          { name: 'columns', type: '1 | 2 | 3 | 4', default: '3', description: 'Columns from 768px up.' },
        ]}
      />
    </>
  );
}
