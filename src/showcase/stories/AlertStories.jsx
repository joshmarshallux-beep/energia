'use client';

import { useState } from 'react';
import { Alert, Button, MessageBar } from '@/components/ui';
import { PropsTable, Stack, Story } from '../kit';

export const heroControls = {
  variant: { type: 'select', options: ['primary', 'secondary'], default: 'secondary' },
  title: { type: 'boolean', default: false },
  dismissible: { type: 'boolean', default: false },
};

export function Hero({ variant, title, dismissible }) {
  return (
    <div style={{ width: '100%', maxWidth: '35rem' }}>
      <Alert variant={variant} title={title ? 'Bank details' : undefined} onDismiss={dismissible ? () => {} : undefined}>
        If you have both electricity and gas, or more than one account, update the bank details on each account
        separately.
      </Alert>
    </div>
  );
}

export default function AlertStories() {
  const [visible, setVisible] = useState(true);
  const [barVisible, setBarVisible] = useState(true);

  return (
    <>
      <Story title="Variants" description="UAT's two alert colours: primary (pink) and secondary (orange). Border in the colour, a 10% tint behind, a soft shadow.">
        <Stack $gap="lg">
          <Alert variant="primary">Your next bill will be issued on the 1st of the month.</Alert>
          <Alert variant="secondary">
            If you have both electricity and gas, or more than one account, update the bank details on each account
            separately.
          </Alert>
        </Stack>
      </Story>

      <Story title="With title and close" description="Title uses the alert-title text style (Locator).">
        {visible ? (
          <Alert variant="primary" title="Direct Debit set up" onDismiss={() => setVisible(false)}>
            Your first payment will be collected after your next bill.
          </Alert>
        ) : (
          <Button variant="tertiary" size="sm" onClick={() => setVisible(true)}>
            Show alert again
          </Button>
        )}
      </Story>

      <Story
        title="MessageBar"
        description="The site-wide message under the header (UAT .messagingblock). Separate component: MessageBar."
        padding="none"
      >
        {barVisible ? (
          <MessageBar onDismiss={() => setBarVisible(false)}>
            Planned maintenance on Sunday from 2am to 6am. Some services may be unavailable.
          </MessageBar>
        ) : (
          <div style={{ padding: '1rem' }}>
            <Button variant="tertiary" size="sm" onClick={() => setBarVisible(true)}>
              Show message again
            </Button>
          </div>
        )}
      </Story>

      <PropsTable
        rows={[
          { name: 'variant', type: "'primary' | 'secondary'", default: "'primary'", description: 'Pink or orange.' },
          { name: 'title', type: 'string', description: 'Optional heading.' },
          { name: 'onDismiss', type: '() => void', description: 'Shows a close button.' },
          { name: 'icon', type: 'ReactNode', description: 'Optional leading icon (UAT alerts have none).' },
          { name: 'role', type: "'status' | 'alert'", default: "'status'", description: "Use 'alert' only for urgent messages." },
        ]}
      />
    </>
  );
}
