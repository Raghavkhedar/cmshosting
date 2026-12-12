
import type { Block } from 'payload'

export const DestinationWhy: Block = {
  slug: 'destinationWhy',
  interfaceName: 'DestinationWhyBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    {
      name: 'points',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'note',
      type: 'textarea',
      admin: { description: 'Optional. Shown on the photo under "In practice", e.g. how a real route was planned.' },
    },
  ],
}
