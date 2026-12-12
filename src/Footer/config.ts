
import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'tagline', type: 'text' },
    { name: 'phone', type: 'text' },
    { name: 'email', type: 'text' },
    {
      name: 'columns',
      type: 'array',
      maxRows: 4,
      admin: { initCollapsed: true },
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'links',
          type: 'array',
          fields: [link({ appearances: false })],
          admin: { initCollapsed: true },
        },
      ],
    },
    { name: 'legal', type: 'text', admin: { description: 'Registered company name and address.' } },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}