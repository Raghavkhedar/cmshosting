import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationJudeBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { JudeMockup } from './JudeMockup'
import { JudeMockupSriLanka } from './JudeMockupSriLanka'
import { JudeVietnam } from './JudeVietnam'

export const DestinationJudeBlock: React.FC<Props> = (props) =>
  props.mockup === 'vietnam' ? <JudeVietnam {...props} /> : <JudeStandard {...props} />

const JudeStandard: React.FC<Props> = ({ eyebrow, heading, body, steps, links, image, caption, mockup }) => (
  <section id="jude" className="bg-volcanic py-28 text-white">
    <div className="mx-auto grid max-w-[1440px] gap-12 px-[clamp(20px,5vw,72px)] lg:grid-cols-12 lg:items-start lg:gap-x-6">
      <div className="flex flex-col gap-[22px] lg:col-span-5">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#9CCBFA] uppercase">{eyebrow}</p>
        <h2 className="text-[clamp(36px,3.8vw,54px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
        <div className="flex flex-col gap-3.5">
          {body?.split(/\n\s*\n/).map((p, i) => (
            <p key={i} className={`text-[17px] leading-relaxed ${i === 1 ? 'font-medium' : 'text-[#D9D5CB]'}`}>{p}</p>
          ))}
        </div>
        <ol className="mt-2.5 border-b border-white/20">
          {steps?.map((step, i) => (
            <li key={step.id} className="grid grid-cols-[40px_1fr] gap-1.5 border-t border-white/20 py-4">
              <span className="text-[13px] font-bold text-[#9CCBFA]">{String(i + 1).padStart(2, '0')}</span>
              <div className="flex flex-col gap-1">
                <span className="text-lg leading-tight font-semibold">{step.title}</span>
                <span className="text-sm leading-relaxed text-[#D9D5CB]">{step.text}</span>
              </div>
            </li>
          ))}
        </ol>
        {links?.map(({ link }, i) => (
          <CMSLink key={i} {...link} appearance="inline" className="mt-2.5 inline-flex h-14 items-center gap-3.5 self-start rounded-full bg-brand-deep pr-[7px] pl-6 font-semibold">
            <span className="flex size-[42px] items-center justify-center rounded-full bg-white text-brand-deep">
              <ArrowRight className="size-4" />
            </span>
          </CMSLink>
        ))}
      </div>

      <figure className="flex flex-col gap-3 lg:sticky lg:top-[180px] lg:col-span-6 lg:col-start-7">
        {mockup === 'sri-lanka' ? <JudeMockupSriLanka image={image} /> : <JudeMockup image={image} />}
        <figcaption className="text-[13px] text-[#C9C4B8]">{caption}</figcaption>
      </figure>
    </div>
  </section>
)