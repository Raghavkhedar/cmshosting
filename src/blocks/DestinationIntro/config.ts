import type { Block } from 'payload'

export const DestinationIntro: Block = {
  slug: 'destinationIntro',
  interfaceName: 'DestinationIntroBlock',
  fields: [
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
