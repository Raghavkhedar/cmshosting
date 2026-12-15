import type { Block } from 'payload'

export const DestinationRegions: Block = {
  slug: 'destinationRegions',
  interfaceName: 'DestinationRegionsBlock',
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'standard',
      options: [
        { label: 'Standard (Bali, Sri Lanka)', value: 'standard' },
        { label: 'Vietnam (six big tiles)', value: 'vietnam' },
      ],
    },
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
        { name: 'coordinates', type: 'text', admin: { description: 'Vietnam layout only, e.g. 22.3°N · 103.8°E' } },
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
        { name: 'goodFor', label: 'A good fit for', type: 'textarea', admin: { description: 'Vietnam layout: separate with commas, e.g. Road trips, Trekking.' } },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
    { name: 'note', type: 'textarea', admin: { description: 'Vietnam layout: sits beside regions 03 and 04.' } },
  ],
}