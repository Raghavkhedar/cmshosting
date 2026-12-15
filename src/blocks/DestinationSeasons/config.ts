import type { Block } from 'payload'

export const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

// What a zone can be like in a given month (used by the month picker)
export const statuses = [
  { label: 'Generally favourable', value: 'favourable' },
  { label: 'Monsoon-affected', value: 'monsoon' },
  { label: 'Transition months', value: 'transition' },
  { label: 'Outside the north-east monsoon', value: 'outside' },
  { label: 'Varies by altitude', value: 'varies' },
]

export const DestinationSeasons: Block = {
  slug: 'destinationSeasons',
  interfaceName: 'DestinationSeasonsBlock',
  fields: [
    {
      name: 'mode',
      type: 'select',
      defaultValue: 'bars',
      options: [
        { label: 'Rainfall bars (Bali)', value: 'bars' },
        { label: 'Month picker (Sri Lanka)', value: 'picker' },
      ],
    },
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
          admin: { description: 'Rainfall bars only. Every month not picked here counts as drier.' },
        },
        {
          name: 'monthly',
          label: 'Month by month',
          type: 'array',
          maxRows: 12,
          admin: { description: 'Month picker only. Twelve rows, January first.' },
          fields: [
            { name: 'status', type: 'select', required: true, options: statuses },
            { name: 'note', type: 'text' },
          ],
        },
        {
          name: 'summary',
          type: 'textarea',
          admin: { description: 'Month picker only. The card under the calendar.' },
        },
        {
          name: 'highlightCaption',
          type: 'text',
          admin: { description: 'Month picker only. Optional, e.g. "the east coast". Shown on the photo as "Worth considering: ...".' },
        },
        {
          name: 'highlightImage',
          type: 'upload',
          relationTo: 'media',
          admin: { description: 'Month picker only. Optional. Shown in the month panel when this zone is the best choice.' },
        },
      ],
    },
    {
      name: 'seasons',
      type: 'array',
      maxRows: 2,
      admin: { description: 'Rainfall bars only.' },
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