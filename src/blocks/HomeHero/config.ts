import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const HomeHero: Block = {
  slug: 'homeHero',
  interfaceName: 'HomeHeroBlock',
  fields: [
    { name: 'heading', label: 'Heading, light part', type: 'text', required: true },
    { name: 'headingBold', label: 'Heading, bold part', type: 'text' },
    linkGroup({ appearances: false, overrides: { maxRows: 2, admin: { description: 'The first is the white button, the second the outlined one.' } } }),
    {
      name: 'facts',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
    {
      name: 'slides',
      type: 'array',
      minRows: 1,
      maxRows: 5,
      admin: { description: 'One photo per destination. The first is shown first. Visitors switch with the numbered list.' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}
