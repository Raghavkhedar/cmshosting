import React from 'react'
import { Plus } from 'lucide-react'
import type { DestinationFaqsBlock as Props } from '@/payload-types'

export const FaqsVietnam: React.FC<Props> = ({ heading, items }) => {
  const list = items ?? []
  const half = Math.ceil(list.length / 2)
  const columns = [list.slice(0, half), list.slice(half)]

  return (
    <section id="faqs" className="pt-[120px] pb-28">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
        <div className="mb-11 flex max-w-[820px] flex-col gap-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#5D5A52] uppercase">FAQs</p>
          <h2 className="text-[clamp(32px,3vw,44px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
        </div>
        <div className="grid items-start gap-x-12 md:grid-cols-2">
          {columns.map((column, c) => (
            <div key={c} className="border-b border-[#231F20]/14">
              {column.map((item) => (
                <details key={item.id} className="group border-t border-[#231F20]/14">
                  <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-5 py-4 text-[19px] leading-[1.35] font-semibold [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <span className="flex size-[34px] flex-none items-center justify-center rounded-full border border-[#231F20]/14 transition-transform group-open:rotate-45">
                      <Plus className="size-4" />
                    </span>
                  </summary>
                  <p className="pr-12 pb-[22px] text-base leading-[1.65] text-[#4E4B44]">{item.answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
