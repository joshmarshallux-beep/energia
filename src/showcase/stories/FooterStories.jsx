'use client';

import Footer from '@/components/layout/footer';
import { PropsTable, Story } from '../kit';
import { footerLinks, footerSocial } from './navItems';

export const heroSurface = 'default';
export const heroWide = true;

const ratingPlaceholder = (
  <span style={{ display: 'inline-block', width: '18.75rem', height: '1.5rem', border: '1px dashed currentColor', borderRadius: 4, opacity: 0.5, fontSize: 14, paddingInline: 8 }}>
    Trustpilot widget
  </span>
);

export function Hero() {
  return <Footer links={footerLinks} social={footerSocial} rating={ratingPlaceholder} hideOnMobile={false} />;
}

export default function FooterStories() {
  return (
    <>
      <Story
        title="One Account"
        description="Legal links and the Trustpilot slot on the left, social icons and copyright on the right. UAT hides the footer below 992px (hideOnMobile), where TabBar takes over."
        padding="none"
      >
        <Footer links={footerLinks} social={footerSocial} rating={ratingPlaceholder} hideOnMobile={false} />
      </Story>

      <PropsTable
        rows={[
          { name: 'links', type: '{label, href}[]', default: '[]', description: 'Legal links.' },
          { name: 'social', type: '{label, href, icon}[]', default: '[]', description: 'Social links; label is the accessible name.' },
          { name: 'rating', type: 'ReactNode', description: 'Slot for the Trustpilot widget.' },
          { name: 'copyright', type: 'string', default: "'Energia Group © All rights reserved.'", description: 'Copyright line.' },
          { name: 'hideOnMobile', type: 'boolean', default: 'true', description: 'Hide below 992px, as on UAT.' },
        ]}
      />
    </>
  );
}
