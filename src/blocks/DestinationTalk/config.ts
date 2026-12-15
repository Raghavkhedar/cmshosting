import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const DestinationTalk: Block = {
  slug: 'destinationTalk',
  interfaceName: 'DestinationTalkBlock',
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'standard',
      options: [
        { label: 'Standard', value: 'standard' },
        { label: 'Vietnam', value: 'vietnam' },
      ],
    },
    { name: 'place', type: 'text', admin: { description: 'Vietnam only. Shown above the heading with the coordinates.' } },
    { name: 'coordinates', type: 'text', admin: { description: 'Vietnam only, e.g. 10.8°N · 106.7°E.' } },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    linkGroup({ appearances: false, overrides: { maxRows: 1 } }),
    { name: 'note', type: 'text' },
  ],
}
