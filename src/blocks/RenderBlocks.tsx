import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import {DestinationHeroBlock} from '@/blocks/DestinationHero/Component'
import { DestinationIntroBlock } from '@/blocks/DestinationIntro/Component'
import { DestinationNavBlock } from '@/blocks/DestinationNav/Component'
import { DestinationRegionsBlock } from '@/blocks/DestinationRegions/Component'
import { DestinationFaqsBlock } from '@/blocks/DestinationFaqs/Component'
import { DestinationTalkBlock } from '@/blocks/DestinationTalk/Component'
import { DestinationPlanBlock } from '@/blocks/DestinationPlan/Component'
import { DestinationJudeBlock } from '@/blocks/DestinationJude/Component'
import { DestinationRoutesBlock} from '@/blocks/DestinationRoutes/Component'
import { DestinationGuideBlock } from '@/blocks/DestinationGuide/Component'
import { DestinationWhyBlock } from '@/blocks/DestinationWhy/Component'
import { DestinationSeasonsBlock } from '@/blocks/DestinationSeasons/Component'
import { DestinationStoriesBlock } from '@/blocks/DestinationStories/Component'
import { DestinationMapBlock } from '@/blocks/DestinationMap/Component'
import { HomeHeroBlock } from '@/blocks/HomeHero/Component'
import { HomeStartBlock } from '@/blocks/HomeStart/Component'
import { HomeDestinationsBlock } from '@/blocks/HomeDestinations/Component'
import { HomeSevenStoriesBlock } from '@/blocks/HomeSevenStories/Component'
import { HomeIntelligenceBlock } from '@/blocks/HomeIntelligence/Component'
import { HomeWayBlock } from '@/blocks/HomeWay/Component'
import { HomeJudeBlock } from '@/blocks/HomeJude/Component'
import { HomeClosingBlock } from '@/blocks/HomeClosing/Component'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  destinationHero: DestinationHeroBlock,
  destinationIntro: DestinationIntroBlock,
  destinationNav: DestinationNavBlock,
  destinationRegions: DestinationRegionsBlock,
  destinationFaqs: DestinationFaqsBlock,
  destinationTalk: DestinationTalkBlock,
  destinationPlan: DestinationPlanBlock,
  destinationJude: DestinationJudeBlock,
  destinationRoutes: DestinationRoutesBlock,  
  destinationGuide: DestinationGuideBlock,
  destinationWhy: DestinationWhyBlock,
  destinationSeasons: DestinationSeasonsBlock,
  destinationStories: DestinationStoriesBlock,
   destinationMap: DestinationMapBlock,
  homeHero: HomeHeroBlock,
  homeStart: HomeStartBlock,
  homeDestinations: HomeDestinationsBlock,
  homeSevenStories: HomeSevenStoriesBlock,
  homeIntelligence: HomeIntelligenceBlock,
  homeWay: HomeWayBlock,
  homeJude: HomeJudeBlock,
  homeClosing: HomeClosingBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment >
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div key={index} className="contents">
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
