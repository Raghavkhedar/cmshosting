import React from 'react'
import type { DestinationIntroBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { IntroVietnam } from './IntroVietnam'

export const DestinationIntroBlock: React.FC<Props> = (props) =>
  props.variant === 'vietnam' ? <IntroVietnam {...props} /> : <IntroStandard {...props} />

const IntroStandard: React.FC<Props> = ({
  eyebrow, heading, body, image, imageLabel, factsTitle, factsNote, facts,
}) => (
  <section id="intro" className="pb-[104px]">
    <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-x-6">
        <div className="flex flex-col gap-[26px] pt-14 lg:col-span-6 lg:pt-24">
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.16em] text-graphite uppercase">{eyebrow}</p>
          )}
          <h2 className="max-w-[640px] text-[clamp(36px,3.6vw,52px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
            {heading}
          </h2>
          <div className="flex max-w-[600px] flex-col gap-[18px]">
            {body?.split(/\n\s*\n/).map((p, i) => (
              <p key={i} className={`text-lg leading-relaxed ${i === 0 ? '' : 'text-graphite'}`}>
                {p}
              </p>
            ))}
          </div>
        </div>

        <div className="relative h-[460px] overflow-hidden rounded-sm shadow-[0_30px_60px_rgba(20,30,20,0.18)] lg:col-span-5 lg:col-start-8 lg:mt-24 lg:h-[660px]">
          <Media fill resource={image} imgClassName="object-cover" />
          {imageLabel && (
            <span className="absolute top-4 right-4 inline-flex h-[30px] items-center rounded-full border border-white/45 bg-white/20 px-3 text-xs font-semibold tracking-[0.06em] text-white backdrop-blur-md">
              {imageLabel}
            </span>
          )}
        </div>
      </div>

      <div className="mt-[72px] flex flex-col gap-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="text-[22px] leading-tight font-semibold tracking-[-0.02em]">{factsTitle}</h3>
          <p className="text-[13px] text-graphite">{factsNote}</p>
        </div>
        <dl className="grid grid-cols-2 gap-x-8 border-b border-charcoal/15 lg:grid-cols-4">
          {facts?.map((f) => (
            <div key={f.id} className="flex flex-col gap-1.5 border-t border-charcoal/15 pt-4 pb-[18px]">
              <dt className="text-xs font-semibold tracking-[0.12em] text-graphite uppercase">{f.label}</dt>
              <dd className="text-[19px] leading-snug font-medium text-balance">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
)
