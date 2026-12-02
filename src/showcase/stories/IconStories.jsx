'use client';

import { EnergiaHomeIcon, LetterIcon, energiaIcons } from '@/components/icons';
import { Grid, PropsTable, Row, Stack, StateCell, StateName, Story } from '../kit';

const SIZES = [24, 20, 18, 16, 14];

export default function IconStories() {
  const entries = Object.entries(energiaIcons);

  return (
    <>
      <Story
        title="Energia icons"
        description="The 39 filled glyphs from the Figma Icons page. Each takes the text colour of its parent and a size prop."
      >
        <Grid $min="9rem" $gap="md">
          {entries.map(([name, IconComponent]) => (
            <StateCell key={name}>
              <IconComponent size="1.5rem" />
              <StateName>{name}</StateName>
            </StateCell>
          ))}
        </Grid>
      </Story>

      <Story
        title="Sizes"
        description="The same sizes the Figma icons offer: 24, 20, 18, 16 and 14px."
      >
        <Stack $gap="md">
          {['icon-my-bills', 'icon-premises', 'icon-tick'].map((name) => {
            const IconComponent = energiaIcons[name];
            return (
              <Row key={name} $gap="lg" $align="center">
                {SIZES.map((px) => (
                  <IconComponent key={px} size={`${px / 16}rem`} />
                ))}
              </Row>
            );
          })}
        </Stack>
      </Story>

      <Story
        title="Colour"
        description="Icons draw in currentColor, so they follow whatever text token their parent sets."
      >
        <Row $gap="lg" $align="center">
          {[
            'var(--semantic-colors-text-primary)',
            'var(--semantic-colors-text-secondary)',
            'var(--semantic-button-button-primary)',
            'var(--semantic-button-button-secondary)',
          ].map((color) => (
            <span key={color} style={{ color, display: 'inline-flex', gap: '0.75rem' }}>
              <EnergiaHomeIcon size="1.5rem" />
              <LetterIcon size="1.5rem" />
            </span>
          ))}
        </Row>
      </Story>

      <PropsTable
        rows={[
          { name: 'size', type: 'string | number', default: "'1em'", description: 'Width and height of the icon.' },
          { name: '...props', type: 'SVG attributes', description: 'Passed to the svg element, for example className or aria-label.' },
        ]}
      />
    </>
  );
}
