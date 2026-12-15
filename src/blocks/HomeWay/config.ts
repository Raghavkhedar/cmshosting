import type { Block } from 'payload'

export const HomeWay: Block = {
  slug: 'homeWay',
  interfaceName: 'HomeWayBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', label: 'Heading, light part', type: 'text', required: true },
    { name: 'headingBold', label: 'Heading, bold part', type: 'text' },
    {
      name: 'steps',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
}
