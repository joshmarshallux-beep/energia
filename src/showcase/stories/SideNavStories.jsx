'use client';

import { useState } from 'react';
import { SideNav } from '@/components/ui';
import {
  EnergiaHomeIcon,
  PaymentCardIcon,
  ProfileIcon,
  SecurityDetailsIcon,
  SettingsIcon,
} from '@/components/icons';
import { PropsTable, Story } from '../kit';

const sections = [
  { id: 'account', label: 'Account Details', icon: <ProfileIcon /> },
  { id: 'property', label: 'Property Details', icon: <EnergiaHomeIcon /> },
  { id: 'payment', label: 'Payment Details', icon: <PaymentCardIcon /> },
  { id: 'security', label: 'Security Details', icon: <SecurityDetailsIcon /> },
  { id: 'privacy', label: 'Privacy Centre', icon: <SettingsIcon /> },
];

function Demo() {
  const [active, setActive] = useState('account');
  return (
    <div style={{ width: '16.5rem', maxWidth: '100%' }}>
      <SideNav
        label="My Details"
        items={sections.map((s) => ({ ...s, active: s.id === active, onClick: () => setActive(s.id) }))}
      />
    </div>
  );
}

export function Hero() {
  return <Demo />;
}

export default function SideNavStories() {
  return (
    <>
      <Story
        title="My Details"
        description="UAT's section menu: white rows 8px apart, the current section in neutral-200 with a pink label. Click to switch."
        surface="brand"
      >
        <Demo />
      </Story>

      <PropsTable
        rows={[
          { name: 'items', type: '{label, href?, icon?, active?, onClick?}[]', default: '[]', description: 'Sections. No href means a button.' },
          { name: 'label', type: 'string', default: "'Sections'", description: 'Accessible name for the nav.' },
        ]}
      />
    </>
  );
}
