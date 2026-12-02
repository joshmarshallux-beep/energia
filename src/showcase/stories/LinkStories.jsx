'use client';

import { Link } from '@/components/ui';
import { PropsTable, Row, Stack, Story } from '../kit';

export const heroControls = {
  variant: { type: 'select', options: ['default', 'subtle'], default: 'default' },
};

export function Hero({ variant }) {
  return (
    <Link variant={variant} href="#">
      {variant === 'subtle' ? "I've forgotten my username" : 'Register now'}
    </Link>
  );
}

export default function LinkStories() {
  return (
    <>
      <Story
        title="Variants"
        description="The three links on the One Account login. Hover them and press Tab to see focus."
      >
        <Stack $gap="lg">
          <Row>
            <Link href="#">Register now</Link>
            <Link variant="subtle" href="#">
              I&apos;ve forgotten my username
            </Link>
          </Row>
        </Stack>
      </Story>

      <Story title="Accent" description="Orange with a dotted underline, for prompts inside a panel (UAT .orange-link).">
        <Link variant="accent" href="#">
          Missed a payment? Pay now
        </Link>
      </Story>

      <Story title="Inverse" description="White with a dotted underline, for brand backgrounds." surface="brand">
        <Link variant="inverse" href="#">
          Energia business customer? Login here
        </Link>
      </Story>

      <PropsTable
        rows={[
          {
            name: 'variant',
            type: "'default' | 'subtle' | 'inverse' | 'accent'",
            default: "'default'",
            description:
              'default: 16px bold, underlined until hover. subtle: 14px bold, underlined on hover. inverse: white, dotted underline.',
          },
          {
            name: 'as',
            type: 'ElementType',
            default: "'a'",
            description: "Render as another element, e.g. Next's Link.",
          },
        ]}
      />
    </>
  );
}
