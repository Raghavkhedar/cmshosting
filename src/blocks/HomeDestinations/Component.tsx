import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { HomeDestinationsBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { Eyebrow, Heading, container } from '../HomeShared'

const tall = ['h-[470px]', 'h-[390px]', 'h-[430px]']
const span = ['lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3']

export const HomeDestinationsBlock: React.FC<Props> = ({ heading, headingBold, intro, cards, soonLabel, soon }) => (
  <section id="destinations" className="pt-16 pb-20">
    <div className={container}>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <Heading light={heading} bold={headingBold} />
        <p className="max-w-[330px] text-[15px] leading-relaxed text-graphite">{intro}</p>
      </div>
      <div className="grid items-end gap-x-6 gap-y-10 lg:grid-cols-12">
        {cards?.map((card, i) => (
          <CMSLink key={card.id} {...card.link} label={null} appearance="inline" className={`group flex flex-col gap-[18px] ${span[i] ?? 'lg:col-span-3'}`}>
            <div className={`relative overflow-hidden rounded-[10px] bg-[#D9D2C4] ${tall[i] ?? 'h-[430px]'}`}>
              <Media fill resource={card.image} pictureClassName="absolute inset-0" imgClassName="object-cover transition-transform duration-[1100ms] group-hover:scale-[1.045]" />
            </div>
            <div className="flex min-h-[134px] flex-col gap-2">
              <h3 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em]">{card.name}</h3>
              <p className="text-[15px] leading-normal text-graphite text-pretty">{card.text}</p>
              <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-brand-deep">
                {card.link?.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-[3px]" />
              </span>
            </div>
          </CMSLink>
        ))}
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Eyebrow>{soonLabel}</Eyebrow>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-1 lg:gap-y-4">
            {soon?.map((place) => (
              <div key={place.id} className="flex flex-col gap-2.5">
                <div className="relative h-[148px] overflow-hidden rounded-[10px] bg-[#D9D2C4]">
                  <Media fill resource={place.image} pictureClassName="absolute inset-0" imgClassName="object-cover saturate-[0.55]" />
                </div>
                <p className="text-lg leading-tight font-semibold tracking-[-0.01em]">{place.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
)
