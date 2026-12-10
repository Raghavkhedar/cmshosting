import type { Block } from 'payload'

export const DestinationFaqs: Block = {
  slug: 'destinationFaqs',
  interfaceName: 'DestinationFaqsBlock',
  fields: [
    { name: 'heading', type: 'text', required: true },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
  ],
}
