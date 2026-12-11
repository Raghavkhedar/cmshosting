import React from 'react'
import type { DestinationJudeBlock } from '@/payload-types'
import { Media } from '@/components/Media'

const plan = [
  { days: 'Days 1–3', place: 'Ubud', note: 'Central Bali · villages, valleys, temples' },
  { days: 'Day 4', place: 'Ubud → Uluwatu', note: 'Travel day, south to the coast' },
  { days: 'Days 5–7', place: 'Uluwatu', note: 'Southern Peninsula · cliffs and ocean' },
]

const pin =
  'absolute -translate-y-1/2 rounded bg-white/85 px-1.5 text-[11px] leading-[18px] font-semibold whitespace-nowrap'

export const JudeMockup: React.FC<{ image: DestinationJudeBlock['image'] }> = ({ image }) => (
  <div className="relative flex flex-col gap-4 overflow-hidden rounded-3xl p-4 text-charcoal dark:[--color-charcoal:#231f20] dark:[--color-graphite:#5d5a52] dark:[--color-paper:#f5f2ea] sm:block sm:h-[780px] ">
    <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
    <div className="absolute inset-0 bg-black/15" />

    {/* Browser window */}
    <div className="relative overflow-hidden rounded-[14px] bg-white shadow-2xl sm:absolute sm:top-[60px] sm:left-7 sm:w-[calc(100%-56px)] sm:max-w-[620px]">
      <div className="flex h-[34px] items-center gap-1.5 bg-[#EFEBE3] px-3">
        {[1, 2, 3].map((dot) => (
          <span key={dot} className="size-[9px] rounded-full bg-[#D2CCC0]" />
        ))}
        <span className="ml-3 text-[11px] font-semibold text-graphite">Jude · Bali trip draft</span>
      </div>

      <div className="grid sm:grid-cols-[44%_1fr]">
        <div className="flex flex-col p-4">
          <span className="text-[11px] font-bold tracking-[0.12em] text-graphite">SAMPLE PLAN</span>
          <span className="mt-1 mb-2.5 text-lg leading-tight font-semibold">The hills and the coast</span>
          {plan.map((row) => (
            <div key={row.days} className="grid grid-cols-[62px_1fr] gap-2.5 border-t border-[#ECE8E0] py-2.5">
              <span className="text-[11px] font-bold text-brand-deep">{row.days}</span>
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold">{row.place}</span>
                <span className="text-[11px] leading-snug text-graphite">{row.note}</span>
              </div>
            </div>
          ))}
          <span className="mt-2.5 rounded-[10px] bg-paper px-3 py-2 text-xs leading-snug">
            Slower mornings, one food experience, a cliff-top evening.
          </span>
        </div>

        {/* Map */}
        <div className="relative min-h-[220px] bg-[#DCE7E7]">
          <div className="absolute inset-x-1.5 top-1/2 aspect-[420/279] -translate-y-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/jude-map.svg" alt="" className="absolute inset-0 size-full" />
            <span className={`${pin} top-[54.4%] left-[calc(62.8%+9px)]`}>Ubud</span>
            <span className={`${pin} top-[88.7%] right-[calc(49.4%+9px)]`}>Uluwatu</span>
          </div>
        </div>
      </div>
    </div>

    {/* Phone */}
    <div className="relative w-[236px] self-center rounded-[40px] border border-white/60 bg-white/20 p-[7px] shadow-2xl backdrop-blur-xl sm:absolute sm:right-[30px] sm:bottom-[30px]">
      <div className="flex h-[420px] flex-col overflow-hidden rounded-[33px] bg-paper">
        <div className="flex items-center gap-2 border-b border-[#E6E1D7] px-3.5 pt-[18px] pb-2.5">
          <span className="flex size-[30px] items-center justify-center rounded-full bg-brand-deep text-[13px] font-bold text-white">J</span>
          <div className="flex flex-col">
            <span className="text-[13px] font-semibold">Jude</span>
            <span className="text-[10px] text-graphite">Planning your Bali trip</span>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3 text-xs leading-normal">
          <p className="max-w-[88%] self-end rounded-[14px] rounded-br-[4px] bg-charcoal px-3 py-2 text-white">
            A few days in the hills, then the ocean. Slow pace, great food.
          </p>
          <p className="max-w-[88%] self-start rounded-[14px] rounded-bl-[4px] bg-white px-3 py-2">
            Here&apos;s a starting point: Ubud first, then the Uluwatu coast. Want to change the pace?
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['Slower', 'Add the east'].map((chip) => (
              <span key={chip} className="rounded-full border border-[#CFC8BB] px-2.5 py-1.5 text-[11px] font-semibold">{chip}</span>
            ))}
          </div>
        </div>
        <div className="mx-2.5 mb-3 flex h-10 items-center rounded-full bg-white px-3.5 text-xs text-graphite">Message Jude</div>
      </div>
    </div>
  </div>
)
