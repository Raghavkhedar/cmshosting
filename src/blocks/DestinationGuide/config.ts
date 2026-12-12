import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const DestinationGuide: Block = {
  slug: 'destinationGuide',
  interfaceName: 'DestinationGuideBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    linkGroup({ appearances: false, overrides: { maxRows: 1 } }),
    {
      name: 'topics',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        {
          name: 'badge',
          type: 'text',
          admin: { description: 'Optional. Adds a "live" badge and a dashed outline, e.g. "LIVE · Last reviewed 12 Dec".' },
        },
      ],
    },
  ],
}