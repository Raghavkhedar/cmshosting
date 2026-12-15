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
        { label: 'Vietnam', value: 'vietnam' },
      ],
      admin: { description: 'Which sample itinerary the picture shows.' },
    },
    { name: 'eyebrow', type: 'text' },
    { name: 'place', type: 'text', admin: { description: 'Vietnam only. Shown above the heading with the coordinates, instead of the eyebrow.' } },
    { name: 'coordinates', type: 'text', admin: { description: 'Vietnam only, e.g. 20.9°N · 107.1°E.' } },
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
    {
      name: 'stops',
      type: 'array',
      maxRows: 4,
      admin: { description: 'Vietnam only. The four stops of the sample itinerary, with a small photo each.' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'note', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
