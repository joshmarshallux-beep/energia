'use client';

import Header from '@/components/layout/header';
import { PropsTable, Story } from '../kit';
import { headerLinks } from './navItems';

export const heroSurface = 'default';
export const heroWide = true;

export const heroControls = {
  notifications: { type: 'boolean', default: true },
};

export function Hero({ notifications }) {
  return (
    <Header
      links={headerLinks}
      notifications={notifications ? { count: 5, href: '#notifications' } : undefined}
    />
  );
}

export default function HeaderStories() {
  return (
    <>
      <Story
        title="One Account"
        description="Logo, links with the current page in pink, the Rewards lockup, More and notifications. Below 992px only the logo and notifications stay; TabBar takes the links."
        padding="none"
      >
        <Header links={headerLinks} notifications={{ count: 5, href: '#notifications' }} />
      </Story>

      <Story title="No unread notifications" description="The count badge only shows above zero." padding="none">
        <Header links={headerLinks} notifications={{ count: 0, href: '#notifications' }} />
      </Story>

      <PropsTable
        rows={[
          { name: 'links', type: '{label, href?, icon?, active?, onClick?}[]', default: '[]', description: 'Header links. No href means a button, e.g. More.' },
          { name: 'notifications', type: '{count?, href, label?}', description: 'Bell button with a count badge.' },
          { name: 'logo', type: 'ReactNode', default: '<EnergiaLogo />', description: 'Replaces the Energia wordmark.' },
          { name: 'logoHref', type: 'string', default: "'/'", description: 'Where the logo links to.' },
        ]}
      />
    </>
  );
}
