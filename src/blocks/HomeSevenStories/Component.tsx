import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { HomeSevenStoriesBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { Eyebrow, Heading, container } from '../HomeShared'

// where each of the seven tiles sits on the 12 column, 6 row grid
const place = [
  { cls: 'lg:col-[1/span_5] lg:row-[1/span_4]', big: true },
  { cls: 'lg:col-[6/span_4] lg:row-[1/span_2]' },
  { cls: 'lg:col-[10/span_3] lg:row-[1/span_2]' },
  { cls: 'lg:col-[6/span_3] lg:row-[3/span_2]' },
  { cls: 'lg:col-[9/span_4] lg:row-[3/span_4]', big: true },
  { cls: 'lg:col-[1/span_3] lg:row-[5/span_2]' },
  { cls: 'lg:col-[4/span_5] lg:row-[5/span_2]' },
]

export const HomeSevenStoriesBlock: React.FC<Props> = ({ eyebrow, heading, headingBold, intro, tiles }) => (
  <section id="seven-stories" className="bg-[#231F20] pt-[76px] pb-[84px] text-[#F7F3EC]">
    <div className={container}>
      <div className="mb-11 grid items-end gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-[18px] lg:col-span-8">
          <Eyebrow className="text-[#7DBBF8]">{eyebrow}</Eyebrow>
          <Heading light={heading} bold={headingBold} br size="text-[clamp(32px,3.75vw,54px)]" className="text-[#F7F3EC]" />
        </div>
        <p className="text-[15px] leading-[1.6] text-[#D5CEC2] text-pretty lg:col-span-4">{intro}</p>
      </div>
      <div className="grid auto-rows-[300px] gap-6 lg:auto-rows-auto lg:grid-cols-12 lg:grid-rows-[repeat(6,108px)]">
        {tiles?.map((tile, i) => {
          const spot = place[i] ?? place[1]
          return (
            <CMSLink key={tile.id} {...tile.link} label={null} appearance="inline" className={`group relative block overflow-hidden rounded-[10px] bg-[#2B2F38] text-white ${spot.cls}`}>
              <Media fill resource={tile.image} pictureClassName="absolute inset-0" imgClassName="object-cover transition-transform duration-[1100ms] group-hover:scale-[1.045]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,16,20,0.74)_0%,rgba(14,16,20,0.3)_30%,rgba(14,16,20,0.42)_50%,rgba(14,16,20,0.8)_72%,rgba(14,16,20,0.9)_100%)]" />
              <div className={`absolute flex items-center justify-between ${spot.big ? 'inset-x-7 top-6' : 'inset-x-5 top-4'}`}>
                <span className="text-[13px] leading-none font-semibold tracking-[0.1em] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex size-9 items-center justify-center rounded-full border border-white/70 transition-colors group-hover:bg-white group-hover:text-[#231F20]">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
              <div className={`absolute flex flex-col ${spot.big ? 'inset-x-7 bottom-7 gap-2.5' : 'inset-x-5 bottom-[18px] gap-1.5'}`}>
                <h3 className={`leading-[1.08] font-semibold tracking-[-0.025em] ${spot.big ? 'text-[34px]' : 'text-[22px]'}`}>{tile.title}</h3>
                <p className={`max-w-[340px] leading-snug text-pretty ${spot.big ? 'text-base' : 'text-sm'}`}>{tile.text}</p>
              </div>
            </CMSLink>
          )
        })}
      </div>
    </div>
  </section>
)
