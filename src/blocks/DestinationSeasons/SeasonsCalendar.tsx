'use client'
import React, { useState } from 'react'
import type { DestinationSeasonsBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { months } from './config'

const fullMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const tones = {
  window: { tile: '#EAD9C0', bar: '#B66D52', height: 4 },
  cooler: { tile: '#DFE5E3', bar: '#5E7A86', height: 3 },
  wet: { tile: '#CFE2DE', bar: '#367C76', height: 8 },
  between: { tile: '#F2EFE8', bar: '#A7A195', height: 3 },
}

export const SeasonsCalendar: React.FC<Props> = ({ place, coordinates, heading, intro, zones, legend, note }) => {
  const [month, setMonth] = useState(2)

  return (
    <section id="seasons" className="bg-sand py-[120px]">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="flex items-center gap-2.5 text-xs font-medium tracking-[0.12em] text-[#5D5A52] uppercase tabular-nums">
              <span aria-hidden="true" className="size-[7px] rounded-full bg-[#1C85ED] shadow-[0_0_0_3px_rgba(28,133,237,0.18)]" />
              <span className="font-semibold text-[#231F20]">{place}</span>
              <span>{coordinates}</span>
            </p>
            <h2 className="text-[clamp(36px,3.6vw,52px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-[#231F20]">{heading}</h2>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5 lg:col-start-8">
            {intro?.split(/\n\s*\n/).map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-[#5D5A52]">{p}</p>
            ))}
          </div>
        </div>

        <div className="rounded-[22px] bg-[#F5F2EA] p-[clamp(16px,2vw,28px)] text-[#231F20]">
          <div className="overflow-x-auto">
            <div role="group" aria-label="Twelve-month calendar" className="flex min-w-[820px] flex-col gap-2">
              <div className="grid grid-cols-[120px_repeat(12,minmax(0,1fr))] gap-1.5">
                <span />
                {months.map((m, i) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={i === month}
                    aria-label={fullMonths[i]}
                    onClick={() => setMonth(i)}
                    className={`h-11 cursor-pointer rounded-lg text-sm font-semibold ${i === month ? 'bg-[#1466C4] text-white' : 'bg-white'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              {zones?.map((zone) => (
                <div key={zone.id} className="grid grid-cols-[120px_repeat(12,minmax(0,1fr))] items-center gap-1.5">
                  <span className="text-sm font-semibold">{zone.name}</span>
                  {zone.monthly?.map((m, i) => {
                    const tone = tones[m.tone ?? 'between']
                    return (
                      <span
                        key={m.id}
                        title={m.label ?? ''}
                        className={`flex h-[54px] flex-col justify-end gap-1 rounded-md p-2 ${i === month ? 'outline-2 -outline-offset-2 outline-[#1466C4]' : ''}`}
                        style={{ background: tone.tile }}
                      >
                        <span className="block rounded-sm" style={{ height: tone.height, background: tone.bar }} />
                      </span>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-[18px] flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#4E4B44]">
              {legend?.map((item) => {
                const tone = tones[item.tone]
                return (
                  <span key={item.id} className="inline-flex items-center gap-2">
                    <span className="h-3 w-5 rounded-[3px]" style={{ background: tone.tile, boxShadow: `inset 0 -3px 0 ${tone.bar}` }} />
                    {item.label}
                  </span>
                )
              })}
            </div>
            <p className="text-xs leading-snug text-[#5D5A52]">{note}</p>
          </div>
        </div>

        <div aria-live="polite" className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#231F20]/14 bg-white p-[22px]">
          <span className="text-xs font-bold tracking-[0.14em] text-[#1466C4] uppercase">In {fullMonths[month]}</span>
          <div className="grid gap-x-6 gap-y-3 md:grid-cols-3">
            {zones?.map((zone) => {
              const m = zone.monthly?.[month]
              return (
                <div key={zone.id} className="flex flex-col gap-[3px]">
                  <span className="text-[13px] font-bold">{zone.name} · {m?.label}</span>
                  <span className="text-sm leading-normal text-[#4E4B44]">{m?.note}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(min(360px,100%),1fr))]">
          {zones?.map((zone) => (
            <article key={zone.id} className="grid grid-cols-[110px_1fr] items-center gap-4 rounded-[18px] border border-[#231F20]/14 bg-[#F5F2EA] p-[18px]">
              <div className="relative h-[110px] overflow-hidden rounded-xl">
                <Media fill resource={zone.highlightImage} pictureClassName="absolute inset-0" imgClassName="object-cover" />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold tracking-[0.14em] text-[#5D5A52] uppercase">{zone.cardLabel}</span>
                <span className="text-[17px] leading-[1.3] font-semibold tracking-[-0.01em]">{zone.cardTitle}</span>
                <span className="text-sm leading-[1.55] text-[#4E4B44]">{zone.summary}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
