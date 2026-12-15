import type { Block } from 'payload'
import { link } from '../../fields/link'

export const HomeSevenStories: Block = {
  slug: 'homeSevenStories',
  interfaceName: 'HomeSevenStoriesBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', label: 'Heading, light part', type: 'text', required: true },
    { name: 'headingBold', label: 'Heading, bold part', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'tiles',
      type: 'array',
      maxRows: 7,
      admin: { description: 'Seven tiles. The tile sizes follow the order, so keep it at seven.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        link({ appearances: false }),
      ],
    },
  ],
}
