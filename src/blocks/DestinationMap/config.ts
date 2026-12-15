
import type { Block } from 'payload'

export const DestinationMap: Block = {
  slug: 'destinationMap',
  interfaceName: 'DestinationMapBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    {
      name: 'map',
      type: 'select',
      required: true,
      defaultValue: 'bali',
      options: [
        { label: 'Bali', value: 'bali' },
        { label: 'Sri Lanka', value: 'sri-lanka' },
        { label: 'Vietnam', value: 'vietnam' },
      ],
    },
    { name: 'note', type: 'text', admin: { description: 'Vietnam only. Small print under the map.' } },
    {
      name: 'areas',
      type: 'array',
      maxRows: 8,
      admin: { description: 'Add them in the same order as the numbers on the map.' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'shortName', type: 'text', admin: { description: 'Used in the list on the map.' } },
        { name: 'tagline', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'places', type: 'text' },
        { name: 'coordinates', type: 'text', admin: { description: 'Vietnam only, e.g. 22.3°N. Shown in the list and above the name.' } },
        { name: 'goodFor', label: 'A good fit for', type: 'textarea', admin: { description: 'Vietnam only. Separate with commas.' } },
        { name: 'tip', label: 'Worth knowing', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}
