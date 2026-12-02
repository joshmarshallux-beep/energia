'use client';

import { useState } from 'react';
import { Button, MessageBar } from '@/components/ui';
import { PropsTable, Story } from '../kit';

export default function MessageBarStories() {
  const [visible, setVisible] = useState(true);
  return (
    <>
      <Story
        title="Site message"
        description="UAT's pink message bar under the header (.messagingblock), with the round close button."
        padding="none"
      >
        {visible ? (
          <MessageBar onDismiss={() => setVisible(false)}>
            Planned maintenance on Sunday from 2am to 6am. Some services may be unavailable.
          </MessageBar>
        ) : (
          <div style={{ padding: '1rem' }}>
            <Button variant="tertiary" size="sm" onClick={() => setVisible(true)}>
              Show message again
            </Button>
          </div>
        )}
      </Story>

      <PropsTable
        rows={[
          { name: 'children', type: 'ReactNode', description: 'The message; links inherit the white text.' },
          { name: 'onDismiss', type: '() => void', description: 'Shows the round close button.' },
        ]}
      />
    </>
  );
}
