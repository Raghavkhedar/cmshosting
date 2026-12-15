import React from 'react'
import type { HomeClosingBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { GhostPill, Heading, PillLink } from '../HomeShared'

export const HomeClosingBlock: React.FC<Props> = ({ heading, headingBold, text, links, image }) => (
  <section id="plan" className="relative flex min-h-[540px] items-center justify-center overflow-hidden bg-[#22344F] text-white">
    <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
    <div className="absolute inset-0 bg-[rgba(12,18,28,0.52)]" />
    <div className="relative flex max-w-[820px] flex-col items-center gap-5 px-6 pt-[72px] pb-[88px] text-center">
      <Heading light={heading} bold={headingBold} br size="text-[clamp(38px,4.6vw,66px)]" className="leading-[1.02]" />
      <p className="max-w-[520px] text-lg leading-[1.55]">{text}</p>
      <div className="mt-2.5 flex flex-wrap justify-center gap-3">
        {links?.map(({ link, id }, i) =>
          i === 0 ? <PillLink key={id} link={link} tone="white" /> : <GhostPill key={id} link={link} dark />,
        )}
      </div>
    </div>
  </section>
)
