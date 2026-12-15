import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationGuideBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { GuideVietnam } from './GuideVietnam'

export const DestinationGuideBlock: React.FC<Props> = (props) =>
  props.variant === 'vietnam' ? <GuideVietnam {...props} /> : <GuideStandard {...props} />

const GuideStandard: React.FC<Props> = ({ eyebrow, heading, intro, links, topics }) => (
  <section id="guide" className="pt-28 pb-[104px]">
    <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
      <div className="mb-11 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-x-6">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-graphite uppercase">{eyebrow}</p>
          <h2 className="text-[clamp(34px,3.4vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
        </div>
        <div className="flex flex-col items-start gap-[22px] lg:col-span-5 lg:col-start-8">
          <p className="text-[17px] leading-relaxed text-graphite">{intro}</p>
          {links?.map(({ link }, i) => (
            <CMSLink key={i} {...link} appearance="inline" className="inline-flex h-[54px] items-center gap-3.5 rounded-full bg-brand-deep pr-[7px] pl-6 text-base font-semibold text-white">
              <span className="flex size-10 items-center justify-center rounded-full bg-white text-brand-deep">
                <ArrowRight className="size-4" />
              </span>
            </CMSLink>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {topics?.map((topic, i) => (
          <article
            key={topic.id}
            className={`flex flex-col gap-2.5 rounded-[18px] px-[26px] pt-[26px] pb-7 ${
              topic.badge
                ? 'border border-dashed border-terracotta/60 bg-[#FBF7F0] dark:bg-card'
                : 'border border-charcoal/10 bg-white dark:bg-card'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold tracking-[0.12em] text-brand-deep">{String(i + 1).padStart(2, '0')}</span>
              {topic.badge && (
                <span className="rounded-full bg-[#FBEBDD] px-2.5 py-1 text-[11px] font-bold whitespace-nowrap text-[#7A4632]">{topic.badge}</span>
              )}
            </div>
            <h3 className="text-[21px] leading-tight font-semibold tracking-[-0.02em]">{topic.title}</h3>
            <p className="text-[15px] leading-relaxed text-graphite">{topic.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
)
