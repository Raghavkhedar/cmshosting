import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const DestinationGuide: Block = {
  slug: 'destinationGuide',
  interfaceName: 'DestinationGuideBlock',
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