import type { Block } from 'payload'
import { link } from '../../fields/link'

export const HomeIntelligence: Block = {
  slug: 'homeIntelligence',
  interfaceName: 'HomeIntelligenceBlock',
  fields: [
    { name: 'heading', label: 'Heading, light part', type: 'text', required: true },
    { name: 'headingBold', label: 'Heading, bold part', type: 'text' },
    { name: 'eyebrow', type: 'text', defaultValue: 'Destination intelligence' },
    {
      name: 'tabs',
      type: 'array',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'name', label: 'Tab name', type: 'text', required: true },
        {
          name: 'map',
          type: 'select',
          required: true,
          options: [
            { label: 'Vietnam', value: 'vietnam' },
            { label: 'Bali', value: 'bali' },
            { label: 'Sri Lanka', value: 'sri-lanka' },
          ],
        },
        { name: 'title', type: 'text', required: true },
        {
          name: 'rows',
          type: 'array',
          admin: { description: 'The numbers are the pins on the map, e.g. "1, 2".' },
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'places', type: 'text', required: true },
            { name: 'pins', type: 'text' },
          ],
        },
        { name: 'note', type: 'text', defaultValue: 'Illustrative map and route. Not to scale.' },
        link({ appearances: false }),
      ],
    },
  ],
}
