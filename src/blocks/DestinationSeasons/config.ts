import type { Block } from 'payload'

export const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

export const DestinationSeasons: Block = {
  slug: 'destinationSeasons',
  interfaceName: 'DestinationSeasonsBlock',
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    {
      name: 'zones',
      type: 'array',
      minRows: 1,
      admin: { description: 'One row of twelve months per zone. Bali has just one.' },
      fields: [
        { name: 'name', type: 'text', admin: { description: 'Optional. Shown above the months when there is more than one zone.' } },
        {
          name: 'wetMonths',
          label: 'Wetter months',
          type: 'select',
          hasMany: true,
          options: months.map((m) => ({ label: m, value: m })),
          admin: { description: 'Every month not picked here counts as drier.' },
        },
      ],
    },
    {
      name: 'seasons',
      type: 'array',
      maxRows: 2,
      fields: [
        {
          name: 'state',
          type: 'select',
          required: true,
          options: [
            { label: 'Drier', value: 'drier' },
            { label: 'Wetter', value: 'wetter' },
          ],
        },
        { name: 'dates', type: 'text', admin: { description: 'e.g. April to October' } },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
    { name: 'note', type: 'text' },
  ],
}