import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
        {name: 'dropdown',
          type: 'array',
          admin: { description: 'Optional. These links appear in a menu under this item.' },
          fields: [link({ appearances: false })],
        },
      ],
      // maxRows, admin : keep as they are
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
    link ({
          appearances: false,
          overrides: { name: 'cta'},
        }),
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
