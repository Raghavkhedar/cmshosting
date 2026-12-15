'use client'
import React, { useState } from 'react'
import type { DestinationSeasonsBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { months, statuses } from './config'
import { sriLankaSeasonMap } from './srilanka-map'

type Status = (typeof statuses)[number]['value']

const hatch = 'repeating-linear-gradient(135deg, #B9CDB0 0 6px, #E4ECDF 6px 12px)'
const fills: Record<Status, string> = {
  favourable: '#7DB46A',
  monsoon: '#5E8FA0',
  transition: '#E0CD9C',
  outside: '#D9E3CF',
  varies: hatch,
}
const labels = Object.fromEntries(statuses.map((s) => [s.value, s.label])) as Record<Status, string>
const fullMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export const SeasonsPicker: React.FC<Props> = ({ eyebrow, heading, intro, zones, note }) => {
  const [month, setMonth] = useState(0)
  const rows = zones ?? []
  const statusOf = (zone: (typeof rows)[number], m: number) => (zone.monthly?.[m]?.status ?? 'varies') as Status

  // The photo comes from the first zone that is favourable this month. Failing that, from the first zone that "varies".
  const pick =
    rows.find((z) => statusOf(z, month) === 'favourable' && z.highlightImage) ??
    rows.find((z) => statusOf(z, month) === 'varies' && z.highlightImage)

  // Only list the statuses this page actually uses
  const used = statuses.filter((s) => rows.some((z) => z.monthly?.some((m) => m.status === s.value)))

  return (
    <section id="seasons" className="bg-[#DCE6E0] py-[104px] max-sm:py-[60px]">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
        <div className="mb-14 grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#5D5A52] uppercase">{eyebrow}</p>
            <h2 className="text-[clamp(30px,3.6vw,52px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance whitespace-pre-line text-[#231F20]">{heading}</h2>
          </div>
          <div className="flex flex-col gap-3.5 lg:col-span-5 lg:col-start-8">
            {intro?.split(/\n\s*\n/).map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-[#5D5A52] sm:text-[17px]">{p}</p>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Calendar */}
          <div className="flex flex-col gap-5 rounded-3xl bg-[#F5F2EA] p-4 text-[#231F20] sm:p-7 lg:col-span-8">
            <div className="flex flex-col gap-3">
              <div role="group" aria-label="Choose a month" className="grid grid-cols-12 items-center gap-[3px] lg:grid-cols-[220px_repeat(12,minmax(0,1fr))] lg:gap-1.5">
                <span className="hidden text-xs font-semibold tracking-[0.14em] text-[#5D5A52] lg:block">SELECT A MONTH</span>
                {months.map((m, i) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={month === i}
                    aria-label={fullMonths[i]}
                    onClick={() => setMonth(i)}
                    className={`flex h-11 min-w-0 items-center justify-center rounded-[10px] text-[11px] font-semibold sm:text-sm ${
                      month === i ? 'bg-[#1466C4] text-white' : 'bg-white text-[#231F20]'
                    }`}
                  >
                    <span className="max-sm:hidden">{m}</span>
                    <span className="sm:hidden">{m[0]}</span>
                  </button>
                ))}
              </div>

              {rows.map((zone) => (
                <div key={zone.id} className="grid items-center gap-1.5 lg:grid-cols-[220px_1fr] lg:gap-1.5">
                  <span className="text-[13px] font-semibold lg:text-[15px]">{zone.name}</span>
                  <div className="grid grid-cols-12 gap-[3px] lg:gap-1.5">
                    {months.map((m, i) => (
                      <span
                        key={m}
                        className={`block h-[22px] rounded-md lg:h-[30px] ${month === i ? 'shadow-[0_0_0_2px_#1466C4]' : ''}`}
                        style={{ background: fills[statusOf(zone, i)] }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-x-[18px] gap-y-2">
              {used.map((s) => (
                <span key={s.value} className="inline-flex items-center gap-2 text-[13px] text-[#4E4B44]">
                  <span className="h-3 w-4 flex-none rounded-[3px]" style={{ background: fills[s.value as Status] }} />
                  {s.label}
                </span>
              ))}
            </div>

            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {rows.map((zone) => (
                <div key={zone.id} className="flex flex-col gap-2 rounded-[18px] bg-white p-5">
                  <span className="text-xs font-bold tracking-[0.14em] text-[#2F654F] uppercase">{zone.name}</span>
                  <p className="text-[15px] leading-relaxed">{zone.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Selected month */}
          <div className="lg:sticky lg:top-[170px] lg:col-span-4">
            <div className="flex flex-col gap-3.5 rounded-[22px] bg-white p-6 text-[#231F20]">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#5D5A52]">IN</span>
                  <span className="text-[34px] leading-none font-semibold tracking-[-0.03em]">{fullMonths[month]}</span>
                </div>
                <div className="w-[104px]">
                  <svg viewBox={sriLankaSeasonMap.viewBox} role="img" aria-label="Sri Lanka coloured by general seasonal conditions for the selected month" className="block h-auto w-full">
                    <defs>
                      <pattern id="sl-vary" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                        <rect width="6" height="6" fill="#E4ECDF" />
                        <rect width="3" height="6" fill="#B9CDB0" />
                      </pattern>
                    </defs>
                    {sriLankaSeasonMap.regions.map((region, i) => {
                      const zone = region.zone === null ? undefined : rows[region.zone]
                      const status = zone ? statusOf(zone, month) : undefined
                      return (
                        <path
                          key={i}
                          d={region.path}
                          fill={!status ? '#EFE9DA' : status === 'varies' ? 'url(#sl-vary)' : fills[status]}
                          stroke="#FFFFFF"
                          strokeWidth="1"
                        />
                      )
                    })}
                    <path d={sriLankaSeasonMap.outline} fill="none" stroke="#8A8270" strokeWidth="1" />
                  </svg>
                </div>
              </div>

              {pick?.highlightImage && (
                <div className="relative h-[170px] overflow-hidden rounded-[14px]">
                  <Media fill resource={pick.highlightImage} pictureClassName="absolute inset-0" imgClassName="object-cover" />
                  <span className="absolute bottom-2.5 left-2.5 inline-flex h-[26px] items-center rounded-full bg-white/90 px-2.5 text-xs font-semibold">
                    Worth considering: {pick.highlightCaption}
                  </span>
                </div>
              )}

              <div>
                {rows.map((zone) => {
                  const entry = zone.monthly?.[month]
                  return (
                    <div key={zone.id} className="flex flex-col gap-1 border-t border-[#231F20]/10 py-3">
                      <span className="flex items-center justify-between gap-2.5">
                        <span className="text-sm font-semibold">{zone.name}</span>
                        <span className="text-xs font-semibold text-[#2F654F]">{labels[statusOf(zone, month)]}</span>
                      </span>
                      <span className="text-sm leading-normal text-[#4E4B44]">{entry?.note}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 text-[13px] leading-normal text-[#5D5A52]">{note}</p>
      </div>
    </section>
  )
}
