import type { Block } from 'payload'
import { link } from '../../fields/link'

export const HomeStart: Block = {
  slug: 'homeStart',
  interfaceName: 'HomeStartBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    {
      name: 'cards',
      type: 'array',
      maxRows: 3,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        link({ appearances: false }),
      ],
    },
    { name: 'orText', type: 'text', defaultValue: 'Or' },
    link({ appearances: false, overrides: { name: 'cta' } }),
  ],
}
