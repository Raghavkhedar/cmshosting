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

// Look of a month in the calendar layout
export const tones = [
  { label: 'Planning window or drier (warm sand)', value: 'window' },
  { label: 'Cooler (grey)', value: 'cooler' },
  { label: 'Wetter (teal)', value: 'wet' },
  { label: 'Between seasons (pale)', value: 'between' },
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
        { label: 'Month calendar (Vietnam)', value: 'calendar' },
      ],
    },
    { name: 'eyebrow', type: 'text' },
    { name: 'place', type: 'text', admin: { description: 'Calendar only. Shown above the heading with the coordinates.' } },
    { name: 'coordinates', type: 'text', admin: { description: 'Calendar only, e.g. 16.5°N · 107.6°E.' } },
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
            { name: 'status', type: 'select', options: statuses, admin: { description: 'Month picker only.' } },
            { name: 'tone', type: 'select', options: tones, admin: { description: 'Calendar only. The colour of the month.' } },
            { name: 'label', type: 'text', admin: { description: 'Calendar only, e.g. Planning window.' } },
            { name: 'note', type: 'text' },
          ],
        },
        {
          name: 'summary',
          type: 'textarea',
          admin: { description: 'Month picker only. The card under the calendar.' },
        },
        { name: 'cardLabel', type: 'text', admin: { description: 'Calendar only. Small heading on this zone\'s card, e.g. NORTHERN VIETNAM.' } },
        { name: 'cardTitle', type: 'text', admin: { description: 'Calendar only. Bold line on this zone\'s card. The summary goes under it.' } },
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
    {
      name: 'legend',
      type: 'array',
      admin: { description: 'Calendar only. The key under the calendar.' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'tone', type: 'select', required: true, options: tones },
      ],
    },
    { name: 'note', type: 'text' },
  ],
}