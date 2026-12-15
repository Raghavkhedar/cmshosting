import React from 'react'
import { ArrowRight, ArrowUp } from 'lucide-react'
import type { HomeJudeBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { Eyebrow, Heading, PillLink, container } from '../HomeShared'

const glass = 'border border-white/50 bg-white/[0.16] backdrop-blur-[14px] backdrop-saturate-[1.3]'

export const HomeJudeBlock: React.FC<Props> = ({ eyebrow, heading, headingBold, body, points, links, image, greeting, inputPlaceholder, note }) => (
  <section id="jude" className="py-20">
    <div className={container}>
      <div className="grid items-center gap-x-6 gap-y-9 lg:grid-cols-12">
        <div className="flex flex-col items-start lg:col-span-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading light={heading} bold={headingBold} br size="text-[clamp(30px,3.2vw,46px)]" className="mt-4 mb-[22px]" />
          <p className="max-w-[520px] text-lg leading-[1.55] text-graphite text-pretty">{body}</p>
          {!!points?.length && (
            <div className="mt-[26px] flex w-full max-w-[520px] flex-col border-b border-charcoal/15">
              {points.map((point, i) => (
                <div key={point.id} className="flex items-baseline gap-4 border-t border-charcoal/15 py-[13px] text-[15px] leading-snug">
                  <span className="text-[13px] font-semibold text-brand-deep tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span>{point.text}</span>
                </div>
              ))}
            </div>
          )}
          {links?.map(({ link, id }) => (
            <PillLink key={id} link={link} tone="dark" className="mt-7 h-[52px]" />
          ))}
        </div>

        <div className="flex flex-col gap-3 lg:col-span-6 lg:col-start-7">
          <div className="relative flex min-h-[560px] items-center justify-center overflow-hidden rounded-3xl bg-[#2A8C93] px-6 py-8">
            <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
            <div aria-hidden="true" className={`absolute top-[10%] left-[8%] h-[34%] w-[46%] rounded-[28px] opacity-55 ${glass}`} />
            <div aria-hidden="true" className={`absolute right-[7%] bottom-[9%] h-[26%] w-[38%] rounded-[28px] opacity-45 ${glass}`} />
            <div className="relative w-[276px] max-w-full rounded-[44px] border border-white/60 bg-white/20 p-2 shadow-[0_30px_60px_rgba(6,36,52,0.35),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-2xl backdrop-saturate-[1.4]">
              <div className="flex h-[448px] flex-col overflow-hidden rounded-[36px] border border-white/35 bg-white/[0.12]">
                <div className="flex items-center gap-2.5 border-b border-white/50 bg-white/60 px-4 pt-5 pb-3">
                  <span className="flex size-[34px] items-center justify-center rounded-full bg-brand-deep text-[15px] font-bold text-white">J</span>
                  <div className="flex flex-col">
                    <span className="text-sm leading-tight font-semibold text-[#231F20]">Jude</span>
                    <span className="text-[11px] text-[#2E2A27]">7Stories travel concierge</span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2.5 px-3.5 py-4">
                  {greeting && (
                    <p className="max-w-[86%] self-start rounded-[16px_16px_16px_4px] bg-white/85 px-[13px] py-2.5 text-[13px] leading-snug text-[#231F20] shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
                      {greeting}
                    </p>
                  )}
                </div>
                <div className="mx-3 mb-3.5 flex h-[46px] items-center gap-2 rounded-full border border-white/70 bg-white/70 pr-1.5 pl-4">
                  <span className="flex-1 text-[13px] text-[#3F3A35]">{inputPlaceholder}</span>
                  <span className="flex size-[34px] items-center justify-center rounded-full bg-[#231F20] text-white">
                    <ArrowUp className="size-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <p className="text-[13px] leading-snug text-graphite">{note}</p>
        </div>
      </div>
    </div>
  </section>
)
