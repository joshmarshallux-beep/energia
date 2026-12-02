'use client';

import { useState } from 'react';
import { Button, Table, ToggleGroup } from '@/components/ui';
import { PropsTable, Story } from '../kit';

const years = [
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
  { value: '2024', label: '2024' },
];

// Placeholder amounts and dates
const bills = {
  2026: [
    { id: 1, date: '30 June 2026', amount: '€229.21', unread: true },
    { id: 2, date: '05 May 2026', amount: '€288.39', unread: true },
    { id: 3, date: '26 February 2026', amount: '€303.88' },
  ],
  2025: [
    { id: 4, date: '12 December 2025', amount: '€271.40' },
    { id: 5, date: '03 October 2025', amount: '€198.02' },
  ],
  2024: [{ id: 6, date: '18 November 2024', amount: '€244.75' }],
};

const columns = [
  { key: 'date', label: 'Bill date' },
  { key: 'amount', label: 'Amount', emphasis: true },
  {
    key: 'action',
    label: 'Action',
    hideLabel: true,
    align: 'right',
    render: (_, row) => (
      <Button variant="tertiary" size="sm" as="a" href="#" aria-label={`View bill from ${row.date}`}>
        View
      </Button>
    ),
  },
];

function BillsTable() {
  const [year, setYear] = useState('2026');
  return (
    <Table
      columns={columns}
      data={bills[year]}
      unreadLabel="Unread bill"
      toolbar={<ToggleGroup label="Select year:" items={years} value={year} onChange={setYear} />}
    />
  );
}

export function Hero() {
  return (
    <div style={{ width: '100%' }}>
      <BillsTable />
    </div>
  );
}

export default function TableStories() {
  return (
    <>
      <Story
        title="My Bills"
        description="UAT's bills table: purple outline, a toolbar with the year filter, grey header, pink dot on unread rows and a small View button. Pick a year to filter."
        surface="brand"
      >
        <BillsTable />
      </Story>

      <Story title="Sortable" description="Columns can still sort; click a header.">
        <Table
          columns={[
            { key: 'date', label: 'Payment date', sortable: true },
            { key: 'amount', label: 'Amount', sortable: true, emphasis: true },
          ]}
          data={[
            { id: 1, date: '2026-06-02', amount: '€120.00' },
            { id: 2, date: '2026-05-02', amount: '€95.50' },
            { id: 3, date: '2026-04-02', amount: '€110.25' },
          ]}
        />
      </Story>

      <PropsTable
        rows={[
          { name: 'columns', type: 'Array<{key, label, sortable?, emphasis?, align?, hideLabel?, render?}>', description: 'Column definitions.' },
          { name: 'data', type: 'Array<Object>', description: 'Rows keyed by column key; unread: true adds the pink dot.' },
          { name: 'toolbar', type: 'ReactNode', description: 'Content above the header, e.g. a ToggleGroup.' },
          { name: 'unreadLabel', type: 'string', default: "'Unread'", description: 'Screen reader text for the dot.' },
          { name: 'striped', type: 'boolean', default: 'false', description: 'Alternating row backgrounds.' },
          { name: 'hoverable', type: 'boolean', default: 'false', description: 'Tint rows on hover.' },
        ]}
      />
    </>
  );
}
