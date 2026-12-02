'use client';

import { Banner, FaqList, IconList, MiniCardSection, Promo } from '@/components/blocks';
import { Button } from '@/components/ui';
import { MeterReadingIcon, MyBillsIcon, UsageIcon } from '@/components/icons';
import { PropsTable, Story } from '../kit';

const insights = [
  { icon: <UsageIcon />, text: 'Easy to view graphs of your electricity usage.' },
  { icon: <MyBillsIcon />, text: 'Personalised energy tips and advice.' },
  { icon: <MeterReadingIcon />, text: 'A budget goal tool to help you take control.' },
];

export default function ContentBlockStories() {
  return (
    <>
      <Story title="Banner" description="UAT .banner-block: page hero on neutral-100 with the display title." padding="none">
        <Banner
          title="Renew with Energia"
          text="As a valued customer, it is easy to sign up to a new contract online, up to 90 days before your current contract ends."
          actions={<Button size="lg" as="a" href="#">View plans</Button>}
        />
      </Story>

      <Story title="MiniCardSection" description="UAT .mini-card-listing-block on brand purple: title, an action and mini cards three across." padding="none">
        <MiniCardSection
          title="4 simple steps to renewing your contract"
          action={<Button variant="inverse-outline" size="lg" as="a" href="#">Renew now</Button>}
          items={[
            { title: '1. Select your plan' },
            { title: '2. Review your new contract details' },
            { title: '3. Confirm your payment details' },
            { title: '4. Review and submit your renewal application' },
          ]}
        />
      </Story>

      <Story title="FaqList" description="UAT .faq-listing-block: question links in a 650px column." padding="none">
        <FaqList
          title="Help and support"
          items={[
            { question: 'Can I renew my contract online?', href: '#q1' },
            { question: 'When can I renew?', href: '#q2' },
            { question: 'Will my direct debit change?', href: '#q3' },
          ]}
        />
      </Story>

      <Story title="IconList" description="UAT .icon-with-text-block rows.">
        <IconList items={insights} />
      </Story>

      <Story title="Promo" description="UAT .insights-promo: an image beside a white panel (no image here, so the panel fills the width)." surface="brand">
        <Promo
          title="Enable Energy Insights?"
          intro="Because your home has a smart meter, you can see your half-hourly usage and get tips to bring your bills down."
          actions={
            <>
              <Button size="lg">Yes, enable Energy Insights</Button>
              <Button size="lg" variant="tertiary">No thanks</Button>
            </>
          }
        >
          <IconList items={insights} />
        </Promo>
      </Story>

      <PropsTable
        rows={[
          { name: 'Banner', type: '{title, text, actions, titleAs}', description: 'Page hero.' },
          { name: 'MiniCardSection', type: '{title, action, items: {title, text?, href?}[]}', description: 'Card grid on brand purple; MiniCard is also exported.' },
          { name: 'FaqList', type: '{title, items: {question, href}[]}', description: 'FAQ links.' },
          { name: 'IconList', type: '{items: {icon, text}[]}', description: 'Icon and text rows.' },
          { name: 'Promo', type: '{image?, imageAlt, title, intro, actions, children}', description: 'Image beside a white panel.' },
        ]}
      />
    </>
  );
}
