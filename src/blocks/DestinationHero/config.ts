import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const DestinationHero: Block = {
  slug: 'destinationHero',
  interfaceName: 'DestinationHeroBlock',
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'eyebrow', type: 'text' }, // BALI · INDONESIA
    { name: 'heading', type: 'textarea', required: true },
    { name: 'intro', type: 'textarea' },
    linkGroup({ appearances: ['default', 'outline'], overrides: { maxRows: 2 } }),
    {
      name: 'strip',
      label: 'Region strip',
      type: 'array',
      maxRows: 8,
      admin: { description: 'Optional. A row of small photos along the bottom of the hero, e.g. the regions from north to south.' },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'detail', type: 'text', admin: { description: 'e.g. 01 · 22.3°N' } },
        { name: 'name', type: 'text', required: true },
      ],
    },
    { name: 'stripStart', type: 'text', admin: { description: 'e.g. NORTH. Label at the start of the strip.' } },
    { name: 'stripEnd', type: 'text', admin: { description: 'e.g. SOUTH. Label at the end of the strip.' } },
    { name: 'axisTop', type: 'text', admin: { description: 'Optional. Top of the vertical scale on the right, e.g. 22°N.' } },
    { name: 'axisBottom', type: 'text', admin: { description: 'Optional. Bottom of the vertical scale, e.g. 8°N.' } },
  ],
}
