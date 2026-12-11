import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const DestinationRoutes: Block = {
  slug: 'destinationRoutes',
  interfaceName: 'DestinationRoutesBlock',
  fields: [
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
        { name: 'map', type: 'upload', relationTo: 'media', required: true },
        { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, maxRows: 2 },
        linkGroup({ appearances: false, overrides: { maxRows: 1 } }),
      ],
    },
    { name: 'note', type: 'text' },
  ],
}
