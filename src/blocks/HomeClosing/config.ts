import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const HomeClosing: Block = {
  slug: 'homeClosing',
  interfaceName: 'HomeClosingBlock',
  fields: [
    { name: 'heading', label: 'Heading, light part', type: 'text', required: true },
    { name: 'headingBold', label: 'Heading, bold part', type: 'text' },
    { name: 'text', type: 'textarea' },
    linkGroup({ appearances: false, overrides: { maxRows: 2, admin: { description: 'The first is the white button, the second the outlined one.' } } }),
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
}
