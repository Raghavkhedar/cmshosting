import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const DestinationRoutes: Block = {
  slug: 'destinationRoutes',
  interfaceName: 'DestinationRoutesBlock',
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'bali',
      options: [
        { label: 'Bali', value: 'bali' },
        { label: 'Sri Lanka', value: 'sri-lanka' },
      ],
      admin: { description: 'Which card layout to use.' },
    },
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    {
      name: 'routes',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'stops', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'why', label: 'Why it works', type: 'text' },
        {
          name: 'tags',
          type: 'array',
          admin: { description: 'Optional. Small labels under the description, e.g. Heritage.' },
          fields: [{ name: 'tag', type: 'text', required: true }],
        },
        { name: 'map', type: 'upload', relationTo: 'media', required: true },
        { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, maxRows: 2 },
        linkGroup({ appearances: false, overrides: { maxRows: 1 } }),
      ],
    },
    { name: 'note', type: 'textarea' },
  ],
}
