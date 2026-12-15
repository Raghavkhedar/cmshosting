import type { Block } from 'payload'

export const DestinationIntro: Block = {
  slug: 'destinationIntro',
  interfaceName: 'DestinationIntroBlock',
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'standard',
      options: [
        { label: 'Standard (Bali, Sri Lanka)', value: 'standard' },
        { label: 'Vietnam (outline beside the text)', value: 'vietnam' },
      ],
    },
    { name: 'place', type: 'text', admin: { description: 'Vietnam layout only. Where the photo was taken, e.g. Ninh Binh.' } },
    { name: 'coordinates', type: 'text', admin: { description: 'Vietnam layout only, e.g. 20.2°N · 105.9°E' } },
    { name: 'outlineNote', type: 'text', admin: { description: 'Vietnam layout only. Reads along the ruler beside the outline, e.g. ≈ 1,650 KM.' } },
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    {
      name: 'body',
      type: 'textarea',
      admin: { description: 'Separate paragraphs with a blank line.' },
    },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'imageLabel', type: 'text' },
    { name: 'factsTitle', type: 'text' },
    { name: 'factsNote', type: 'text' },
    {
      name: 'facts',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
  ],
}
