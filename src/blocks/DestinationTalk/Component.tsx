import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationTalkBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { TalkVietnam } from './TalkVietnam'

export const DestinationTalkBlock: React.FC<Props> = (props) =>
  props.variant === 'vietnam' ? <TalkVietnam {...props} /> : <TalkStandard {...props} />

const TalkStandard: React.FC<Props> = ({ image, heading, text, links, note }) => (
  <section id="talk" className="relative flex min-h-[680px] items-center overflow-hidden text-white">
    <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,20,30,0.72)_0%,rgba(14,20,30,0.45)_50%,rgba(14,20,30,0.2)_100%)]" />
    <div className="relative mx-auto w-full max-w-[1440px] px-[clamp(20px,5vw,72px)] py-24">
      <div className="flex max-w-[640px] flex-col items-start gap-5">
        <h2 className="text-[clamp(44px,5vw,72px)] leading-none font-semibold tracking-[-0.04em]">{heading}</h2>
        <p className="text-lg leading-relaxed whitespace-pre-line">{text}</p>
        {links?.map(({ link }, i) => (
          <CMSLink key={i} {...link} appearance="inline" className="inline-flex h-14 items-center gap-3.5 rounded-full bg-brand-deep pr-[7px] pl-6 font-semibold">
            <span className="flex size-[42px] items-center justify-center rounded-full bg-white text-brand-deep">
              <ArrowRight className="size-4" />
            </span>
          </CMSLink>
        ))}
        <p className="text-sm">{note}</p>
      </div>
    </div>
  </section>
)
