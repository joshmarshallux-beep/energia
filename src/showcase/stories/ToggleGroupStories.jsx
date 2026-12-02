'use client';

import { useState } from 'react';
import { ToggleGroup } from '@/components/ui';
import { PropsTable, Stack, Story } from '../kit';

const years = [
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
  { value: '2024', label: '2024' },
];

function Years(props) {
  const [year, setYear] = useState('2026');
  return <ToggleGroup items={years} value={year} onChange={setYear} {...props} />;
}

export const heroControls = {
  label: { type: 'boolean', default: true },
};

export function Hero({ label }) {
  return <Years label={label ? 'Select year:' : undefined} />;
}

export default function ToggleGroupStories() {
  return (
    <>
      <Story title="Primary" description="UAT's year filter on light backgrounds: pink outline, the selected chip filled.">
        <Stack $gap="lg">
          <Years label="Select year:" />
          <Years />
        </Stack>
      </Story>

      <Story title="Inverse" description="On brand backgrounds (UAT .filter--white): white outline, the selected chip filled white." surface="brand">
        <Years variant="inverse" label="Select year:" />
      </Story>

      <PropsTable
        rows={[
          { name: 'items', type: '{value, label, icon?}[]', default: '[]', description: 'Chips.' },
          { name: 'value', type: 'string', description: 'Selected value.' },
          { name: 'onChange', type: '(value) => void', description: 'Called with the chosen value.' },
          { name: 'variant', type: "'primary' | 'inverse'", default: "'primary'", description: 'inverse is for brand backgrounds.' },
          { name: 'label', type: 'string', description: 'Visible label before the chips; also names the group.' },
        ]}
      />
    </>
  );
}
