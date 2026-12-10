import type { Block } from 'payload'

export const DestinationNav: Block = {
  slug: 'destinationNav',
  interfaceName: 'DestinationNavBlock',
  fields: [
    { name: 'label', type: 'text', required: true },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'anchor', type: 'text', required: true },
      ],
    },
  ],
}
