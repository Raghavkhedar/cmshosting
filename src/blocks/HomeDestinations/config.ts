import type { Block } from 'payload'
import { link } from '../../fields/link'

export const HomeDestinations: Block = {
  slug: 'homeDestinations',
  interfaceName: 'HomeDestinationsBlock',
  fields: [
    { name: 'heading', label: 'Heading, light part', type: 'text', required: true },
    { name: 'headingBold', label: 'Heading, bold part', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'cards',
      type: 'array',
      maxRows: 3,
      admin: { description: 'Open destinations. Their photos get different heights, in this order.' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        link({ appearances: false }),
      ],
    },
    { name: 'soonLabel', type: 'text', defaultValue: 'Coming soon' },
    {
      name: 'soon',
      type: 'array',
      maxRows: 3,
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}
