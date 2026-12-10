import type { Block } from 'payload'
import { link } from '../../fields/link'

export const DestinationPlan: Block = {
  slug: 'destinationPlan',
  interfaceName: 'DestinationPlanBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    {
      name: 'cards',
      type: 'array',
      maxRows: 3,
      fields: [
        { name: 'featured', type: 'checkbox' },
        { name: 'label', type: 'text' },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        link({ appearances: false }),
      ],
    },
  ],
}
