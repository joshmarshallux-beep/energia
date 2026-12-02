'use client';

import { Link, PasswordInput } from '@/components/ui';
import { Grid, PropsTable, Story } from '../kit';

export const heroControls = {
  error: { type: 'boolean', default: false },
  disabled: { type: 'boolean', default: false },
};

export function Hero({ error, disabled }) {
  return (
    <PasswordInput
      placeholder="Enter your password here"
      disabled={disabled}
      error={error ? 'Enter your password.' : undefined}
      footer={
        <Link variant="subtle" href="#">
          I&apos;ve forgotten my password
        </Link>
      }
    />
  );
}

export default function PasswordInputStories() {
  return (
    <>
      <Story
        title="States"
        description="Show / Hide swaps the field between hidden and plain text. The toggle is a real button: Tab to it and press Enter."
      >
        <Grid>
          <PasswordInput placeholder="Enter your password here" />
          <PasswordInput defaultValue="correct-horse" />
          <PasswordInput defaultValue="wrong" error="Enter your password." />
          <PasswordInput placeholder="Enter your password here" disabled />
          <PasswordInput variant="prominent" placeholder="Enter your password here" />
        </Grid>
      </Story>

      <PropsTable
        rows={[
          { name: 'label', type: 'string', default: "'Password:'", description: 'Field label.' },
          { name: 'showLabel', type: 'string', default: "'Show'", description: 'Toggle text while hidden.' },
          { name: 'hideLabel', type: 'string', default: "'Hide'", description: 'Toggle text while shown.' },
          {
            name: 'footer',
            type: 'ReactNode',
            description: 'Content under the field, e.g. a subtle Link. Every other Input prop is passed through.',
          },
        ]}
      />
    </>
  );
}
