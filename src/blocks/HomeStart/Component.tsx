import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { HomeStartBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { Eyebrow, PillLink, container } from '../HomeShared'

export const HomeStartBlock: React.FC<Props> = ({ eyebrow, cards, orText, cta }) => (
  <section aria-label="Choose a starting point" className="pt-16 pb-[72px]">
    <div className={container}>
      <Eyebrow className="mb-7">{eyebrow}</Eyebrow>
      <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
        {cards?.map((card) => (
          <CMSLink
            key={card.id}
            {...card.link}
            label={null}
            appearance="inline"
            className="group relative flex h-[440px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#141213] text-white shadow-[0_18px_40px_rgba(35,31,32,0.16)]"
          >
            <div className="absolute inset-x-0 top-0 h-[74%] overflow-hidden">
              <Media fill resource={card.image} pictureClassName="absolute inset-0" imgClassName="object-cover transition-transform duration-[1100ms] group-hover:scale-[1.045]" />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,18,19,0.35)_0%,rgba(20,18,19,0)_22%,rgba(20,18,19,0.15)_40%,rgba(20,18,19,0.86)_60%,#141213_74%)]" />
            <div className="relative flex flex-col gap-2 px-6 pb-6">
              <h3 className="text-[30px] leading-[1.08] font-semibold tracking-[-0.025em] text-balance">{card.title}</h3>
              <p className="mb-2.5 text-sm leading-snug text-[#D5CEC2]">{card.text}</p>
              <span className="flex h-[50px] items-center justify-center gap-2.5 rounded-[14px] bg-[#F2EFEA] text-[15px] font-semibold text-[#231F20] transition-colors group-hover:bg-white">
                {card.link?.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-[3px]" />
              </span>
            </div>
          </CMSLink>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-[18px] gap-y-3.5">
        <span className="text-lg font-medium text-graphite">{orText}</span>
        {cta && <PillLink link={cta} tone="blue" className="h-14" />}
      </div>
    </div>
  </section>
)
