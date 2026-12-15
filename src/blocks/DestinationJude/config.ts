import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const DestinationJude: Block = {
  slug: 'destinationJude',
  interfaceName: 'DestinationJudeBlock',
  fields: [
    {
      name: 'mockup',
      type: 'select',
      defaultValue: 'bali',
      options: [
        { label: 'Bali', value: 'bali' },
        { label: 'Sri Lanka', value: 'sri-lanka' },
      ],
      admin: { description: 'Which sample itinerary the picture shows.' },
    },
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    {
      name: 'steps',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
      ],
    },
    linkGroup({ appearances: false, overrides: { maxRows: 1 } }),
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', type: 'text' },
  ],
}
