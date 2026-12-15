
'use client'
import React, { useEffect, useState } from 'react'
import type { DestinationMapBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { bali } from './bali'
import { sriLanka } from './srilanka'
import { MapVietnam } from './MapVietnam'

// size of each drawing, its background colours and the area selected at first
const maps = {
  bali: { ...bali, width: 1000, height: 696, start: 2, section: '#DCE7E7', stage: '#CFDFE0' },
  'sri-lanka': {
    ...sriLanka,
    width: 560,
    height: 889,
    start: 1,
    section: '#E4E8E1',
    stage: '#F5F2EA',
  },
}

const panel =
  'rounded-[18px] border border-white/70 bg-[#F5F2EA]/85 shadow-[0_18px_40px_rgba(20,40,48,0.16)] backdrop-blur-lg'
const label = 'text-[11px] font-bold tracking-[0.12em] uppercase'

export const DestinationMapBlock: React.FC<Props> = (props) =>
  props.map === 'vietnam' ? <MapVietnam {...props} /> : <MapStandard {...props} map={props.map} />

const MapStandard: React.FC<Omit<Props, 'map'> & { map: 'bali' | 'sri-lanka' }> = ({ eyebrow, heading, intro, map, areas }) => {
  const { base, zones, width, height, start, section, stage } = maps[map]
  const [selected, setSelected] = useState(start)
  const tall = height > width
  const zone = zones[selected]
  const area = areas?.[selected]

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
    <section id="map" className="pt-[104px] pb-28 text-[#231F20]" style={{ background: section }}>
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
        <div className="mb-11 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-[22px] lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#5D5A52] uppercase">
              {eyebrow}
            </p>
            <h2 className="text-[clamp(36px,3.8vw,54px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
              {heading}
            </h2>
          </div>
          <p className="leading-relaxed whitespace-pre-line text-[#5D5A52] lg:col-span-5 lg:col-start-8">
            {intro}
          </p>
        </div>

        <div
          className="relative flex flex-col gap-3 overflow-hidden rounded-3xl p-3 xl:block xl:h-[760px] xl:p-0"
          style={{ background: stage }}
        >
          <div
            className={
              tall
                ? 'xl:absolute xl:top-5 xl:right-[376px] xl:left-[274px]'
                : 'xl:absolute xl:top-[26px] xl:left-2 xl:w-[calc(100%-384px)]'
            }
          >
            <div
              className={`relative mx-auto w-full ${tall ? 'max-w-[454px]' : ''}`}
              style={{ aspectRatio: `${width} / ${height}` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={base} alt="" className="absolute inset-0 size-full" />
              <svg
                viewBox={`0 0 ${width} ${height}`}
                aria-hidden="true"
                className="absolute inset-0 size-full"
              >
                {zones.map((z, i) => (
                  <path
                    key={i}
                    d={z.path}
                    onClick={() => setSelected(i)}
                    strokeLinejoin="round"
                    strokeWidth={i === selected ? 2.2 : 1}
                    className={`cursor-pointer transition-colors ${
                      i === selected
                        ? 'fill-[#1C85ED]/20 stroke-[#1C85ED]'
                        : 'fill-transparent stroke-[#231F20]/15 hover:fill-[#1C85ED]/10'
                    }`}
                  />
                ))}
              </svg>

              {zone.towns.map((town) => (
                <span
                  key={town.name}
                  className="pointer-events-none absolute max-sm:hidden"
                  style={{ left: `${town.x}%`, top: `${town.y}%` }}
                >
                  <span className="absolute -top-1 -left-1 size-2 rounded-full bg-[#231F20] ring-2 ring-white" />
                  <span
                    className={`absolute -top-2.5 rounded bg-white/85 px-1.5 text-[10px] leading-[18px] font-semibold whitespace-nowrap sm:text-xs ${town.left ? 'right-2' : 'left-2'}`}
                  >
                    {town.name}
                  </span>
                </span>
              ))}

              {zones.map((z, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Select ${areas?.[i]?.name ?? `area ${i + 1}`}`}
                  aria-pressed={i === selected}
                  onClick={() => setSelected(i)}
                  style={{ left: `${z.x}%`, top: `${z.y}%` }}
                  className={`absolute flex size-[26px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border text-xs font-bold shadow ${
                    i === selected
                      ? 'border-[#1466C4] bg-[#1466C4] text-white'
                      : 'border-[#231F20]/40 bg-white'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className={`${panel} p-3 xl:absolute xl:bottom-6 xl:left-6 xl:w-[250px]`}>
            <p className={`${label} px-2 pb-2 text-[#4E4B44]`}>Choose an area</p>
            <div className="grid grid-cols-2 gap-x-1.5 gap-y-0.5 xl:grid-cols-1">
              {areas?.map((a, i) => (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={i === selected}
                  onClick={() => setSelected(i)}
                  className={`flex min-h-9 cursor-pointer items-center gap-2.5 rounded-[10px] px-2 text-left text-sm font-semibold ${
                    i === selected ? 'bg-[#1466C4] text-white' : 'hover:bg-[#1C85ED]/10'
                  }`}
                >
                  <span className="text-xs">{i + 1}</span>
                  {a.shortName || a.name}
                </button>
              ))}
            </div>
          </div>

          {area && (
            <div
              aria-live="polite"
              className={`${panel} flex flex-col gap-3.5 p-4 xl:absolute xl:top-6 xl:right-6 xl:bottom-6 xl:w-[352px] xl:overflow-auto`}
            >
              <div className="relative h-[170px] flex-none overflow-hidden rounded-xl">
                <Media
                  key={area.id}
                  fill
                  resource={area.image}
                  pictureClassName="absolute inset-0"
                  imgClassName="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className={`${label} text-[#1466C4]`}>
                  {String(selected + 1).padStart(2, '0')} · Area
                </span>
                <h3 className="text-2xl leading-tight font-semibold tracking-[-0.025em]">
                  {area.name}
                </h3>
                <p className="font-medium">{area.tagline}</p>
                <p className="text-sm leading-relaxed text-[#4E4B44]">{area.description}</p>
              </div>
              {area.places && (
                <div className="flex flex-col gap-1 border-t border-[#231F20]/15 pt-3">
                  <span className={`${label} text-[#4E4B44]`}>Major places</span>
                  <p className="text-sm leading-normal font-medium">{area.places}</p>
                </div>
              )}
              {area.tip && (
                <div className="flex flex-col gap-1 rounded-[10px] bg-[#1C85ED]/10 px-3.5 py-3">
                  <span className={`${label} text-[#1466C4]`}>Worth knowing</span>
                  <p className="text-sm leading-normal">{area.tip}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}