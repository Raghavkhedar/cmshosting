import React from 'react'
import type { DestinationHeroBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { ArrowDown, ArrowRight } from 'lucide-react'

export const DestinationHeroBlock: React.FC<Props> = ({ image, eyebrow, heading, intro, links }) => (
   <section data-hero className="relative flex min-h-[900px] flex-col justify-end overflow-hidden text-white">
  <Media fill priority resource={image} imgClassName="object-cover" />
  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,20,16,0.45)_0%,transparent_20%,rgba(14,20,16,0.1)_50%,rgba(14,20,16,0.78)_100%)]" />
  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,20,16,0.42)_0%,transparent_55%)]" />

  <div className="relative mx-auto w-full max-w-[1440px] px-[clamp(20px,5vw,72px)] pb-32 lg:pb-[228px]">
    <div className="flex max-w-[720px] flex-col items-start gap-6">
      {eyebrow && (
        <span className="inline-flex h-[34px] items-center rounded-full border border-white/45 bg-white/20 px-3.5 text-xs font-semibold tracking-[0.18em] backdrop-blur-md">
          {eyebrow}
        </span>
      )}
      <h1 className="text-[clamp(56px,6vw,86px)] leading-[0.96] font-semibold tracking-[-0.045em] whitespace-pre-line">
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
  </div>
  <div aria-hidden="true" className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold tracking-[0.2em]">
  <span>SCROLL</span>
  <span className="h-9 w-px bg-white/80" />
</div>
</section>
)
