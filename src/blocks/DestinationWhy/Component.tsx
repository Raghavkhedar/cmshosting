
import React from 'react'
import type { DestinationWhyBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { WhyVietnam } from './WhyVietnam'

export const DestinationWhyBlock: React.FC<Props> = (props) =>
  props.variant === 'vietnam' ? <WhyVietnam {...props} /> : <WhyStandard {...props} />

const WhyStandard: React.FC<Props> = ({ eyebrow, heading, body, points, image, note }) => (
  <section id="why" className="bg-sand py-28">
    <div className="mx-auto grid max-w-[1440px] gap-x-6 gap-y-10 px-[clamp(20px,5vw,72px)] lg:grid-cols-12 lg:items-start">
      <div className="lg:sticky lg:top-[180px] lg:col-span-5">
        <div className="relative h-[480px] overflow-hidden rounded-[6px] lg:h-[640px]">
          <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
          {note && (
            <div className="absolute inset-x-4 bottom-4 flex flex-col gap-1 rounded-[14px] bg-[#F5F2EA]/95 px-4 py-3.5 text-[#231F20]">
              <span className="text-[11px] font-bold tracking-[0.12em] text-brand-deep">IN PRACTICE</span>
              <span className="text-sm leading-snug">{note}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-[22px] lg:col-span-6 lg:col-start-7">
        <p className="text-xs font-semibold tracking-[0.16em] text-graphite uppercase">{eyebrow}</p>
        <h2 className="text-[clamp(34px,3.4vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
        <div className="flex flex-col gap-3">
          {body?.split(/\n\s*\n/).map((p, i) => (
            <p key={i} className="text-[17px] leading-relaxed text-graphite">{p}</p>
          ))}
        </div>
        <ol className="mt-3 border-b border-charcoal/15">
          {points?.map((point, i) => (
            <li key={point.id} className="grid grid-cols-[64px_1fr] items-baseline gap-x-4 gap-y-2 border-t border-charcoal/15 py-[22px]">
              <span className="text-[30px] leading-none font-semibold tracking-[-0.03em] text-brand-deep tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[21px] leading-tight font-semibold tracking-[-0.02em]">{point.title}</h3>
                <p className="text-[15px] leading-normal text-graphite">{point.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
)
