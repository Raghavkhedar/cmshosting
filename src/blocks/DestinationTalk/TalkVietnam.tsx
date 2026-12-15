import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationTalkBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'

export const TalkVietnam: React.FC<Props> = ({ image, place, coordinates, heading, text, links, note }) => (
  <section id="talk" className="relative flex min-h-[720px] items-center justify-center overflow-hidden bg-[#4E5E7A] text-center text-white">
    <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
    <div className="absolute inset-0 bg-[rgba(12,22,26,0.5)]" />
    <div className="relative flex max-w-[780px] flex-col items-center gap-5 px-6 py-24">
      <p className="flex items-center gap-2.5 text-xs font-medium tracking-[0.12em] text-[#BFD3D4] uppercase tabular-nums">
        <span aria-hidden="true" className="size-[7px] rounded-full bg-[#7DBBF8] shadow-[0_0_0_3px_rgba(125,187,248,0.25)]" />
        <span className="font-semibold text-white">{place}</span>
        <span>{coordinates}</span>
      </p>
      <h2 className="text-[clamp(44px,5vw,76px)] leading-none font-semibold tracking-[-0.04em]">{heading}</h2>
      <div className="flex flex-col gap-4">
        {text?.split(/\n\s*\n/).map((p, i) => (
          <p key={i} className={`text-lg leading-relaxed ${i === 1 ? 'font-medium' : ''}`}>{p}</p>
        ))}
      </div>
      <div className="mt-1.5 flex flex-col items-center gap-3">
        {links?.map(({ link }, i) => (
          <CMSLink key={i} {...link} appearance="inline" className="inline-flex h-14 items-center gap-3.5 rounded-full bg-brand-deep pr-[7px] pl-6 font-semibold">
            <span className="flex size-[42px] items-center justify-center rounded-full bg-white text-brand-deep">
              <ArrowRight className="size-4" />
            </span>
          </CMSLink>
        ))}
        <span className="text-sm">{note}</span>
      </div>
    </div>
  </section>
)
