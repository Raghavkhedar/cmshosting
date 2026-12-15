import type { Block } from 'payload'
import { linkGroup } from '../../fields/linkGroup'

export const HomeJude: Block = {
  slug: 'homeJude',
  interfaceName: 'HomeJudeBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', label: 'Heading, light part', type: 'text', required: true },
    { name: 'headingBold', label: 'Heading, bold part', type: 'text' },
    { name: 'body', type: 'textarea' },
    {
      name: 'points',
      type: 'array',
      maxRows: 5,
      admin: { description: 'What Jude helps with. Leave empty until it is confirmed.' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    linkGroup({ appearances: false, overrides: { maxRows: 1 } }),
    { name: 'image', type: 'upload', relationTo: 'media', required: true, admin: { description: 'Soft background photo behind the phone.' } },
    { name: 'greeting', type: 'text', admin: { description: "Jude's first chat bubble." } },
    { name: 'inputPlaceholder', type: 'text', defaultValue: 'Message Jude' },
    { name: 'note', type: 'text' },
  ],
}
