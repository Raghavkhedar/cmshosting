
import React from 'react'
import type { DestinationJudeBlock } from '@/payload-types'
import { Media } from '@/components/Media'

const days = [
  { when: 'Day 1', place: 'Colombo', note: 'Arrival' },
  { when: 'Days 2–3', place: 'Sigiriya', note: 'Ancient heritage' },
  { when: 'Day 4', place: 'Kandy', note: 'Culture and temples' },
  { when: 'Days 5–6', place: 'Ella', note: 'Tea country' },
  { when: 'Days 7–8', place: 'Galle', note: 'A coastal finish' },
]

export const JudeMockupSriLanka: React.FC<{ image: DestinationJudeBlock['image'] }> = ({ image }) => (
  <div className="relative flex flex-col gap-4 sm:block sm:pt-10 sm:pb-[60px]">
    {/* Photo */}
    <div className="relative h-[320px] overflow-hidden rounded-3xl sm:h-[520px]">
      <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
      <div className="absolute inset-0 bg-[rgba(16,30,24,0.35)]" />
    </div>

    {/* Laptop */}
    <div
      role="img"
      aria-label="Illustrative itinerary in a trip-planner window"
      className="w-full sm:absolute sm:top-[150px] sm:-left-12 sm:w-[500px]"
    >
      <div className="rounded-t-2xl bg-[#231F20] px-2.5 pt-2.5">
        <div className="grid grid-cols-[minmax(0,1fr)_150px] overflow-hidden rounded-t-lg bg-[#F5F2EA] text-[#231F20]">
          <div className="flex flex-col gap-2.5 px-[18px] pt-[18px] pb-4">
            <span className="flex items-center gap-2 text-[13px] font-bold">
              <span className="size-[18px] rounded-md bg-[#1C85ED]" />
              Jude
            </span>
            <span className="text-[11px] font-semibold tracking-[0.12em] text-[#5D5A52]">
              YOUR SRI LANKA ITINERARY · ILLUSTRATIVE
            </span>
            <ol className="flex flex-col">
              {days.map((day) => (
                <li key={day.when} className="grid grid-cols-[72px_1fr] items-center gap-2.5 border-t border-[#231F20]/10 py-2.5">
                  <span className="text-xs font-semibold text-[#5D5A52]">{day.when}</span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold">{day.place}</span>
                    <span className="text-xs text-[#5D5A52]">{day.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-[#E4E8E1] p-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/jude-map-sri-lanka.svg" alt="" className="block w-full" />
          </div>
        </div>
      </div>
      <div className="-mx-[18px] h-3.5 rounded-b-[18px] bg-gradient-to-b from-[#CFC8B8] to-[#B6AE9C]" />
    </div>

    {/* Phone */}
    <div
      role="img"
      aria-label="Illustrative route on a phone: Colombo, Sigiriya, Kandy, Ella, Galle"
      className="w-[196px] self-center rounded-[34px] bg-[#231F20] p-2 shadow-2xl sm:absolute sm:-right-3 sm:-bottom-2.5"
    >
      <div className="flex flex-col gap-2.5 rounded-[27px] bg-[#F5F2EA] px-3.5 py-4 text-[#231F20]">
        <span className="text-[10px] font-bold tracking-[0.12em] text-[#5D5A52]">ROUTE · ILLUSTRATIVE</span>
        <div className="rounded-2xl bg-[#E4E8E1] px-[30px] py-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/jude-map-sri-lanka.svg" alt="" className="block w-full" />
        </div>
        <ul className="flex flex-col gap-1.5">
          {days.map((day) => (
            <li key={day.place} className="flex items-center gap-2 text-xs font-semibold">
              <span className="size-2 rounded-full bg-[#1C85ED]" />
              {day.place}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
)