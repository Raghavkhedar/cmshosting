
import type { Block } from 'payload'

export const DestinationStories: Block = {
  slug: 'destinationStories',
  interfaceName: 'DestinationStoriesBlock',
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'standard',
      options: [
        { label: 'Standard (picture grid)', value: 'standard' },
        { label: 'Vietnam (row of seven panels)', value: 'vietnam' },
      ],
    },
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    { name: 'place', type: 'text', admin: { description: 'Used in "The Two of Us in Bali."' } },
    { name: 'planUrl', label: 'Plan link URL', type: 'text', defaultValue: '#jude' },
    {
      name: 'stories',
      type: 'array',
      maxRows: 7,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'tagline', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}
