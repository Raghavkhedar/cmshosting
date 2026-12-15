import React from 'react'
import { Plus } from 'lucide-react'
import type { DestinationFaqsBlock as Props } from '@/payload-types'
import { FaqsVietnam } from './FaqsVietnam'

export const DestinationFaqsBlock: React.FC<Props> = (props) =>
  props.variant === 'vietnam' ? <FaqsVietnam {...props} /> : <FaqsStandard {...props} />

const FaqsStandard: React.FC<Props> = ({ heading, items }) => (
  <section id="faqs" className="py-28">
    <div className="mx-auto grid max-w-[1440px] gap-8 px-[clamp(20px,5vw,72px)] lg:grid-cols-12 lg:items-start lg:gap-x-6">
      <div className="flex flex-col gap-5 lg:sticky lg:top-[180px] lg:col-span-4">
        <p className="text-xs font-semibold tracking-[0.16em] text-graphite uppercase">FAQs</p>
        <h2 className="text-[clamp(30px,2.8vw,40px)] leading-[1.05] font-semibold tracking-[-0.035em]">{heading}</h2>
        <p className="text-[15px] text-graphite">
          Something else on your mind? <a href="#talk" className="font-semibold text-brand-deep">Ask a travel expert</a>
        </p>
      </div>
      <div className="border-b border-charcoal/15 lg:col-span-7 lg:col-start-6">
        {items?.map((item) => (
          <details key={item.id} className="group border-t border-charcoal/15">
            <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-5 py-4 text-[19px] font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <Plus className="size-5 flex-none transition-transform group-open:rotate-45" />
            </summary>
            <p className="pr-12 pb-[22px] leading-relaxed text-graphite">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
)
