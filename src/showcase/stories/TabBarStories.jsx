'use client';

import TabBar from '@/components/layout/tab-bar';
import { PropsTable, Story } from '../kit';
import { tabBarItems } from './navItems';

export default function TabBarStories() {
  return (
    <>
      <Story
        title="Mobile tab bar"
        description="UAT's bottom navigation below 992px. Shown here in the flow and at every width (fixed=false, responsive=false); in an app it pins to the bottom of the screen on mobile only."
        surface="sunken"
      >
        <div style={{ maxWidth: '24.375rem', marginInline: 'auto' }}>
          <TabBar items={tabBarItems} fixed={false} responsive={false} />
        </div>
      </Story>

      <PropsTable
        rows={[
          { name: 'items', type: '{label, href?, icon, active?, onClick?}[]', default: '[]', description: 'Tabs. No href means a button, e.g. More.' },
          { name: 'fixed', type: 'boolean', default: 'true', description: 'Pin to the bottom of the viewport.' },
          { name: 'responsive', type: 'boolean', default: 'true', description: 'Hide from 992px up, as on UAT.' },
        ]}
      />
    </>
  );
}
