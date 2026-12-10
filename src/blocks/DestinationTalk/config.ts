import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const DestinationTalk: Block = {
  slug: 'destinationTalk',
  interfaceName: 'DestinationTalkBlock',
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    linkGroup({ appearances: false, overrides: { maxRows: 1 } }),
    { name: 'note', type: 'text' },
  ],
}
