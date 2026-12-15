'use client'
import React, { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationMapBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { vietnam } from './vietnam'

const tags = (text?: string | null) => text?.split(',').map((t) => t.trim()).filter(Boolean) ?? []
const small = 'text-[11px] font-bold tracking-[0.12em] text-[#D6E2E2]'

export const MapVietnam: React.FC<Props> = ({ eyebrow, heading, intro, areas, note }) => {
  const [selected, setSelected] = useState(vietnam.start)
  const area = areas?.[selected]
  const items = tags(area?.goodFor)

  // the "See it on the map" cards in the Regions block pick an area too
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLElement>('a[data-region]')
      if (link) setSelected(Number(link.dataset.region))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <section id="map" className="relative overflow-hidden bg-[#214C56] py-28 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.035)_0_1px,transparent_1px_64px),repeating-linear-gradient(90deg,rgba(255,255,255,0.035)_0_1px,transparent_1px_64px)]"
      />
      <div className="relative mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
        <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12 lg:items-start">
          {/* Heading and the list of regions */}
          <div className="flex flex-col gap-[22px] lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9CCBFA] uppercase">{eyebrow}</p>
            <h2 className="text-[clamp(34px,3.2vw,46px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
            <div className="flex flex-col gap-3">
              {intro?.split(/\n\s*\n/).map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-[#D6E2E2]">{p}</p>
              ))}
            </div>
            <div className="mt-2 grid gap-x-2 gap-y-1">
              {areas?.map((a, i) => {
                const on = i === selected
                return (
                  <button
                    key={a.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSelected(i)}
                    className={`grid min-h-14 w-full cursor-pointer grid-cols-[30px_1fr] items-center gap-x-2.5 gap-y-0.5 rounded-xl border px-3 py-2 text-left ${
                      on ? 'border-[#7DBBF8]/70 bg-[#1C85ED]/25' : 'border-white/15'
                    }`}
                  >
                    <span className={`row-span-2 inline-flex size-7 items-center justify-center rounded-full text-xs font-bold ${on ? 'bg-[#1C85ED]' : 'bg-white/15'}`}>
                      {i + 1}
                    </span>
                    <span className="text-[15px] leading-tight font-semibold">{a.shortName || a.name}</span>
                    <span className="text-[11px] leading-snug text-[#BFD3D4] tabular-nums">
                      {a.coordinates} · {a.places?.split('·')[0]?.trim()}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* The map */}
          <div className="flex flex-col gap-[18px] lg:col-span-4">
            <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none" style={{ aspectRatio: `${vietnam.width} / ${vietnam.height}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={vietnam.base} alt="" className="absolute inset-0 size-full rounded-2xl" />
              <svg viewBox={`0 0 ${vietnam.width} ${vietnam.height}`} aria-hidden="true" className="absolute inset-0 size-full">
                {vietnam.zones.map((path, i) => (
                  <path
                    key={i}
                    d={path}
                    onClick={() => setSelected(i)}
                    strokeLinejoin="round"
                    strokeWidth={i === selected ? 2 : 0.8}
                    className={`cursor-pointer ${i === selected ? 'fill-[#1C85ED]/20 stroke-[#1C85ED]' : 'fill-transparent stroke-[#214C56]/35'}`}
                  />
                ))}
              </svg>

              {vietnam.words.map((w) => (
                <span
                  key={w.text}
                  className={`pointer-events-none absolute whitespace-nowrap ${
                    w.kind === 'country'
                      ? 'text-[11px] font-semibold tracking-[0.3em] text-white/55'
                      : w.kind === 'peak'
                        ? 'text-[10px] font-semibold text-[#214C56]'
                        : 'text-[11px] font-medium text-[#214C56] italic'
                  }`}
                  style={{ left: `${w.x}%`, top: `${w.y}%`, transform: w.kind === 'country' ? 'translate(-50%, -50%)' : 'translate(-50%, 6px)' }}
                >
                  {w.text}
                </span>
              ))}

              {vietnam.places.map((place) => {
                const on = place.zone === selected
                return (
                  <div key={place.name} className="pointer-events-none absolute size-0 max-sm:hidden" style={{ left: `${place.x}%`, top: `${place.y}%` }}>
                    <span className={`absolute -top-[5px] -left-[5px] size-2.5 rounded-full shadow-[0_0_0_2px_#fff] ${on ? 'bg-[#1C85ED]' : 'bg-[#214C56]'}`} />
                    <span
                      className={`absolute rounded px-1.5 py-px text-xs leading-[18px] whitespace-nowrap ${place.before ? 'right-[9px]' : 'left-[9px]'} ${
                        on ? 'bg-[#1466C4] font-bold text-white' : 'bg-white/90 font-medium text-[#231F20]'
                      }`}
                      style={{ top: place.dy }}
                    >
                      {place.name}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="flex flex-wrap gap-x-[18px] gap-y-2 text-xs text-[#D6E2E2]">
              <span className="inline-flex items-center gap-[7px]">
                <span className="size-2.5 rounded-full bg-[#1C85ED] shadow-[0_0_0_2px_#fff]" />
                Destination
              </span>
              <span className="inline-flex items-center gap-[7px]">
                <span className="size-0 border-x-[6px] border-b-[10px] border-x-transparent border-b-[#F5F2EA]" />
                Peak
              </span>
              <span className="inline-flex items-center gap-[7px]">
                <span className="h-0.5 w-[18px] bg-[#5D9CC4]" />
                Major river
              </span>
              <span>{note}</span>
            </div>
          </div>

          {/* The selected region */}
          {area && (
            <div
              aria-live="polite"
              className="flex flex-col gap-3.5 rounded-[20px] border border-white/20 bg-white/10 p-[18px] backdrop-blur-lg lg:sticky lg:top-[170px] lg:col-span-4"
            >
              <div className="relative h-[170px] overflow-hidden rounded-xl bg-[#22352A]">
                <Media key={area.id} fill resource={area.image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold tracking-[0.12em] text-[#9CCBFA] uppercase">
                  Region {String(selected + 1).padStart(2, '0')} · {area.coordinates}
                </span>
                <h3 className="text-2xl leading-[1.12] font-semibold tracking-[-0.025em]">{area.name}</h3>
                <p className="text-base leading-[1.4] font-medium">{area.tagline}</p>
                <p className="text-sm leading-[1.55] text-[#D6E2E2]">{area.description}</p>
              </div>
              <div className="flex flex-col gap-1.5 border-t border-white/20 pt-3">
                <span className={small}>MAJOR DESTINATIONS</span>
                <span className="text-[15px] font-semibold">{area.places}</span>
              </div>
              {!!items.length && (
                <div className="flex flex-col gap-1.5">
                  <span className={small}>A GOOD FIT FOR</span>
                  <span className="flex flex-wrap gap-1.5">
                    {items.map((t) => (
                      <span key={t} className="inline-flex h-[26px] items-center rounded-full border border-white/30 bg-white/14 px-2.5 text-[11px] font-medium whitespace-nowrap">
                        {t}
                      </span>
                    ))}
                  </span>
                </div>
              )}
              <a href="#routes" className="inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-[#9CCBFA]">
                Find a route through this region <ArrowRight className="size-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
