import React from 'react'
import type { DestinationHeroBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { ArrowDown, ArrowRight } from 'lucide-react'

export const DestinationHeroBlock: React.FC<Props> = ({ image, eyebrow, heading, intro, links, strip, stripStart, stripEnd, axisTop, axisBottom }) => {
  const hasStrip = !!strip?.length

  return (
   <section data-hero className={`relative flex flex-col justify-end overflow-hidden text-white ${hasStrip ? 'min-h-[820px] lg:min-h-[940px]' : 'min-h-[900px]'}`}>
  <Media fill priority resource={image} imgClassName="object-cover" />
  <div
    className={`absolute inset-0 ${
      hasStrip
        ? 'bg-[linear-gradient(180deg,rgba(12,22,24,0.5)_0%,rgba(12,22,24,0)_20%,rgba(12,22,24,0.12)_45%,rgba(12,22,24,0.86)_82%,#10262B_100%)]'
        : 'bg-[linear-gradient(180deg,rgba(14,20,16,0.45)_0%,transparent_20%,rgba(14,20,16,0.1)_50%,rgba(14,20,16,0.78)_100%)]'
    }`}
  />
  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,20,16,0.42)_0%,transparent_55%)]" />

  {hasStrip && (axisTop || axisBottom) && (
    <div aria-hidden="true" className="absolute top-1/2 right-[clamp(20px,5vw,72px)] hidden -translate-y-1/2 flex-col items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] lg:flex">
      <span className="[writing-mode:vertical-rl]">{axisTop}</span>
      <span className="block h-40 w-px bg-gradient-to-b from-white to-white/15" />
      <span className="[writing-mode:vertical-rl]">{axisBottom}</span>
    </div>
  )}

  <div className={`relative mx-auto w-full max-w-[1440px] px-[clamp(20px,5vw,72px)] ${hasStrip ? 'pb-6 lg:pb-14' : 'pb-32 lg:pb-[228px]'}`}>
    <div className={`flex flex-col items-start gap-6 ${hasStrip ? 'max-w-[760px]' : 'max-w-[720px]'}`}>
      {eyebrow && hasStrip && <p className="text-[13px] font-semibold tracking-[0.2em]">{eyebrow}</p>}
      {eyebrow && !hasStrip && (
        <span className="inline-flex h-[34px] items-center rounded-full border border-white/45 bg-white/20 px-3.5 text-xs font-semibold tracking-[0.18em] backdrop-blur-md">
          {eyebrow}
        </span>
      )}
      <h1 className={`${hasStrip ? 'text-[clamp(48px,6.4vw,92px)]' : 'text-[clamp(56px,6vw,86px)]'} leading-[0.96] font-semibold tracking-[-0.045em] whitespace-pre-line`}>
        {heading}
      </h1>
      {intro && <p className="max-w-[540px] text-lg leading-relaxed">{intro}</p>}
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3.5">
        {links?.map(({ link }, i) => (
          <CMSLink
            key={i}
            {...link}
            appearance="inline"
            className={
              i === 0
                ? 'inline-flex h-14 items-center gap-3.5 rounded-full bg-brand-deep pr-[7px] pl-6 font-semibold'
                : 'inline-flex min-h-11 items-center gap-2.5 font-semibold'
            }
          >
            {i === 0 ? (
              <span className="flex size-[42px] items-center justify-center rounded-full bg-white text-brand-deep">
                <ArrowRight className="size-4" />
              </span>
            ) : (
              <ArrowDown className="size-4" />
            )}
          </CMSLink>
        ))}
      </div>
    </div>

    {hasStrip && (
      <div className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-3 pb-6 lg:mt-14 lg:pt-[18px] lg:pb-[34px]">
        <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] text-[#C9DADB] lg:tracking-[0.18em]">
          <span className="lg:hidden">{stripStart} TO {stripEnd}</span>
          <span className="hidden lg:contents">
            {stripStart}
            <span className="block h-px flex-1 bg-white/25" />
            {stripEnd}
          </span>
        </p>
        <ul className="-mx-[clamp(20px,5vw,72px)] flex gap-2.5 overflow-x-auto px-[clamp(20px,5vw,72px)] lg:mx-0 lg:gap-4 lg:overflow-visible lg:px-0">
          {strip.map((item) => (
            <li key={item.id} className="w-[118px] flex-none lg:w-auto lg:min-w-0 lg:flex-1">
              <a href="#regions" className="group flex flex-col gap-2">
                <span className="relative block h-16 overflow-hidden rounded-lg border border-white/35 transition-transform group-hover:-translate-y-1 lg:h-[84px]">
                  <Media fill resource={item.image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
                </span>
                <span className="flex flex-col gap-px">
                  <span className="text-[11px] font-semibold tracking-[0.08em] text-[#C9DADB] tabular-nums">{item.detail}</span>
                  <span className="text-[13px] leading-tight font-semibold">{item.name}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    )}
  </div>
  {!hasStrip && <div aria-hidden="true" className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold tracking-[0.2em]">
  <span>SCROLL</span>
  <span className="h-9 w-px bg-white/80" />
</div>}
</section>
  )
}
