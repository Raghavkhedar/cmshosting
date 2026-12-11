
import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationPlanBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'

export const DestinationPlanBlock: React.FC<Props> = ({ eyebrow, heading, intro, cards }) => (
  <section id="plan" className="pt-28 pb-[104px]">
    <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
      <div className="mb-12 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-x-6">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-graphite uppercase">{eyebrow}</p>
          <h2 className="text-[clamp(36px,3.8vw,54px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
        </div>
        <p className="text-[17px] leading-relaxed whitespace-pre-line text-graphite lg:col-span-5 lg:col-start-8">{intro}</p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {cards?.map((card) =>
          card.featured ? (
            <article key={card.id} className="relative flex min-h-[560px] flex-col justify-end overflow-hidden rounded-[22px] text-white lg:flex-[2]">
              <Media fill resource={card.image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,18,24,0.35)_0%,rgba(16,18,24,0.1)_30%,rgba(16,18,24,0.62)_55%,rgba(16,18,24,0.9)_100%)]" />
              <span className="absolute top-8 left-8 rounded-full border border-white/45 bg-white/20 px-3 py-1.5 text-xs font-bold tracking-[0.14em] backdrop-blur-md">{card.label}</span>
              <div className="relative flex flex-col items-start gap-3 p-8">
                <h3 className="max-w-[520px] text-[40px] leading-[1.05] font-semibold tracking-[-0.03em]">{card.title}</h3>
                <p className="max-w-[480px] text-[17px] leading-relaxed">{card.text}</p>
                <CMSLink {...card.link} appearance="inline" className="mt-2.5 inline-flex h-[54px] items-center gap-3.5 rounded-full bg-brand-deep pr-[7px] pl-6 font-semibold">
                  <span className="flex size-10 items-center justify-center rounded-full bg-white text-brand-deep">
                    <ArrowRight className="size-4" />
                  </span>
                </CMSLink>
              </div>
            </article>
          ) : (
            <article key={card.id} className="flex min-h-[560px] flex-col overflow-hidden rounded-[22px] border border-charcoal/15 bg-white dark:bg-card lg:flex-1">
              <div className="relative h-[220px]">
                <Media fill resource={card.image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-7">
                <span className="text-xs font-bold tracking-[0.14em] text-graphite">{card.label}</span>
                <h3 className="text-[26px] leading-[1.12] font-semibold tracking-[-0.025em]">{card.title}</h3>
                <p className="text-[15px] leading-relaxed text-graphite">{card.text}</p>
                <CMSLink {...card.link} appearance="inline" className="mt-auto flex h-[52px] items-center justify-center rounded-full border border-charcoal/50 font-semibold" />
              </div>
            </article>
          ),
        )}
      </div>
    </div>
  </section>
)


