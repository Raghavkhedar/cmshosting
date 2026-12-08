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
  ],
}
