import type { CollectionConfig } from 'payload'
//Custom Destination blocks
import { DestinationHero } from '../../blocks/DestinationHero/config'
import { DestinationIntro } from '../../blocks/DestinationIntro/config'
import { DestinationNav } from '@/blocks/DestinationNav/config';
import { DestinationRegions } from '@/blocks/DestinationRegions/config';
import { DestinationFaqs } from '@/blocks/DestinationFaqs/config';
import { DestinationTalk } from '@/blocks/DestinationTalk/config';
import { DestinationPlan } from '@/blocks/DestinationPlan/config';
import { DestinationJude } from '@/blocks/DestinationJude/config';
import { DestinationRoutes } from '@/blocks/DestinationRoutes/config';
import { DestinationGuide } from '@/blocks/DestinationGuide/config';
import { DestinationWhy } from '@/blocks/DestinationWhy/config';
import { DestinationSeasons } from '@/blocks/DestinationSeasons/config'
import { DestinationStories } from '@/blocks/DestinationStories/config'
import { DestinationMap } from '@/blocks/DestinationMap/config'
import { HomeHero } from '@/blocks/HomeHero/config'
import { HomeStart } from '@/blocks/HomeStart/config'
import { HomeDestinations } from '@/blocks/HomeDestinations/config'
import { HomeSevenStories } from '@/blocks/HomeSevenStories/config'
import { HomeIntelligence } from '@/blocks/HomeIntelligence/config'
import { HomeWay } from '@/blocks/HomeWay/config'
import { HomeJude } from '@/blocks/HomeJude/config'
import { HomeClosing } from '@/blocks/HomeClosing/config'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [CallToAction, Content, MediaBlock, Archive, FormBlock, DestinationHero, DestinationIntro, DestinationNav, DestinationRegions, DestinationFaqs, DestinationTalk, DestinationPlan, DestinationJude, DestinationRoutes, DestinationGuide, DestinationWhy, DestinationSeasons, DestinationStories, DestinationMap, HomeHero, HomeStart, HomeDestinations, HomeSevenStories, HomeIntelligence, HomeWay, HomeJude, HomeClosing],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'destination',
      type: 'select',
      defaultValue: 'bali',
      options: [
        { label: 'Bali', value: 'bali' },
        { label: 'Sri Lanka', value: 'sri-lanka' },
        { label: 'Vietnam', value: 'vietnam' },
      ],
      admin: { position: 'sidebar', description: 'Sets the accent colours of the page.' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
