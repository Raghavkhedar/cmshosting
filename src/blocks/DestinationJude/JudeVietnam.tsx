import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationJudeBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'

// where the four numbers sit on the little map (percent), and which side the name goes
const pins = [
  { x: 37.5, y: 26.09, before: true },
  { x: 39.5, y: 35.05, before: true },
  { x: 58.0, y: 27.47, before: false },
  { x: 78.83, y: 85.27, before: true },
]

export const JudeVietnam: React.FC<Props> = ({ place, coordinates, heading, body, steps, links, image, caption, stops }) => (
  <section id="jude" className="bg-volcanic py-28 text-white">
    <div className="mx-auto grid max-w-[1440px] gap-12 px-[clamp(20px,5vw,72px)] lg:grid-cols-12 lg:items-center lg:gap-x-6">
      <div className="flex flex-col gap-[22px] lg:col-span-5">
        <p className="flex items-center gap-2.5 text-xs font-medium tracking-[0.12em] text-[#BFD3D4] uppercase tabular-nums">
          <span aria-hidden="true" className="size-[7px] rounded-full bg-[#7DBBF8] shadow-[0_0_0_3px_rgba(125,187,248,0.25)]" />
          <span className="font-semibold text-white">{place}</span>
          <span>{coordinates}</span>
        </p>
        <h2 className="text-[clamp(38px,3.8vw,56px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
        <div className="flex flex-col gap-3.5">
          {body?.split(/\n\s*\n/).map((p, i) => (
            <p key={i} className={`text-[17px] leading-relaxed ${i === 1 ? 'font-semibold' : 'text-[#D6E2E2]'}`}>{p}</p>
          ))}
        </div>
        <ol className="mt-1.5 border-b border-white/20">
          {steps?.map((step, i) => (
            <li key={step.id} className="flex items-center gap-4 border-t border-white/20 py-3.5">
              <span className="flex size-9 flex-none items-center justify-center rounded-full border border-[#9CCBFA]/60 text-[13px] font-bold text-[#9CCBFA]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-xl leading-tight font-semibold">{step.title}</span>
            </li>
          ))}
        </ol>
        {links?.map(({ link }, i) => (
          <CMSLink key={i} {...link} appearance="inline" className="mt-2 inline-flex h-14 items-center gap-3.5 self-start rounded-full bg-brand-deep pr-[7px] pl-6 font-semibold">
            <span className="flex size-[42px] items-center justify-center rounded-full bg-white text-brand-deep">
              <ArrowRight className="size-4" />
            </span>
          </CMSLink>
        ))}
      </div>

      <figure className="flex flex-col gap-3 lg:col-span-7">
        <div className="relative flex flex-col gap-4 sm:block sm:h-[820px]">
          <div className="relative h-[320px] overflow-hidden rounded-3xl bg-[#2C4A40] sm:absolute sm:inset-0 sm:h-auto">
            <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
            <div className="absolute inset-0 bg-[rgba(10,24,28,0.2)]" />
          </div>

          {/* Laptop */}
          <div role="img" aria-label="Illustrative itinerary in a trip-planner window" className="w-full sm:absolute sm:top-[110px] sm:left-9 sm:w-[560px] sm:max-w-[calc(100%-72px)]">
            <div className="rounded-t-2xl rounded-b-md bg-[#1C1E20] px-2.5 pt-2.5 pb-3 shadow-[0_30px_70px_rgba(0,0,0,0.45)]">
              <div className="grid overflow-hidden rounded-md bg-white text-[#231F20] sm:grid-cols-2">
                <div className="flex flex-col gap-2.5 p-[18px]">
                  <span className="flex items-center gap-2 text-[13px] font-bold text-[#1466C4]">
                    <span className="flex size-[22px] items-center justify-center rounded-md bg-[#1466C4] text-[11px] text-white">J</span>
                    Jude
                  </span>
                  <span className="text-2xl leading-[1.08] font-semibold tracking-[-0.025em]">Build your Vietnam trip with Jude.</span>
                  <span className="text-xs leading-normal text-[#5D5A52]">Explore, plan and shape an itinerary that&apos;s yours.</span>
                  <span className="mt-auto rounded-lg bg-[#F5F2EA] px-2.5 py-2 text-[11px] leading-snug">Example itinerary. Illustrative only.</span>
                </div>
                <div className="bg-[#FBFAF6] px-3.5 pt-3.5 pb-2.5">
                  <span className="text-[11px] font-bold tracking-[0.1em] text-[#5D5A52]">YOUR VIETNAM ITINERARY</span>
                  {stops?.map((stop, i) => (
                    <div key={stop.id} className="grid grid-cols-[26px_1fr_74px] items-center gap-2.5 border-t border-[#ECE8E0] py-[9px] first:mt-2">
                      <span className="flex size-[26px] items-center justify-center rounded-full bg-[#1466C4] text-[11px] font-bold text-white">{i + 1}</span>
                      <span className="flex flex-col">
                        <span className="text-[13px] font-semibold">{stop.name}</span>
                        <span className="text-[11px] text-[#5D5A52]">{stop.note}</span>
                      </span>
                      <span className="relative h-10 overflow-hidden rounded-md bg-[#C9D2CE]">
                        {stop.image && <Media fill resource={stop.image} pictureClassName="absolute inset-0" imgClassName="object-cover" />}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="-mx-[30px] h-3.5 rounded-b-[18px] bg-gradient-to-b from-[#C9CCCF] to-[#9DA1A5] max-sm:hidden" />
          </div>

          {/* Phone */}
          <div
            role="img"
            aria-label="Illustrative route on a phone: Hanoi, Ninh Binh, Ha Long Bay, Hoi An"
            className="w-[232px] self-center rounded-[40px] border border-white/55 bg-white/20 p-[7px] shadow-[0_26px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:absolute sm:right-9 sm:bottom-9"
          >
            <div className="flex h-[440px] flex-col overflow-hidden rounded-[33px] bg-[#F5F2EA] text-[#231F20]">
              <div className="flex items-center justify-between px-3.5 pt-[18px] pb-2">
                <span className="text-[13px] font-bold">Your route</span>
                <span className="text-[10px] font-semibold text-[#4E4B44]">ILLUSTRATIVE</span>
              </div>
              <div className="flex-1 px-2 pb-2">
                <div className="relative w-full overflow-hidden rounded-xl bg-[#DCE6E8]" style={{ aspectRatio: '420 / 644' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/jude-map-vietnam.svg" alt="" className="absolute inset-0 size-full" />
                  {pins.map((pin, i) => (
                    <div key={i} className="absolute size-0" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
                      <span className="absolute -top-[11px] -left-[11px] flex size-[22px] items-center justify-center rounded-full bg-[#1C85ED] text-[11px] font-bold text-white shadow-[0_0_0_2px_#fff]">{i + 1}</span>
                      <span className={`absolute -top-2.5 rounded bg-white/90 px-[7px] text-[11px] leading-[18px] font-semibold whitespace-nowrap ${pin.before ? 'right-3.5' : 'left-3.5'}`}>
                        {stops?.[i]?.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <figcaption className="text-[13px] text-[#BFD3D4]">{caption}</figcaption>
      </figure>
    </div>
  </section>
)
