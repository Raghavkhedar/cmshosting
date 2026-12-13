import type { Block } from 'payload'

export const DestinationRegions: Block = {
  slug: 'destinationRegions',
  interfaceName: 'DestinationRegionsBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    {
      name: 'regions',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'tagline', type: 'text' },
        { name: 'places', type: 'text' },
        { name: 'description', type: 'textarea' },
        {
          name: 'category',
          type: 'select',
          options: [
            { label: 'Coast', value: 'coast' },
            { label: 'Heritage', value: 'heritage' },
            { label: 'Highlands', value: 'highlands' },
            { label: 'Tea country', value: 'tea' },
            { label: 'Wild', value: 'wild' },
          ],
        },
        { name: 'goodFor', label: 'A good fit for', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
    { name: 'note', type: 'textarea' },
  ],
}