import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationRegionsBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { RegionTiles } from './RegionTiles'
import { RegionsVietnam } from './RegionsVietnam'

// which regions (by position) go in which column
const columns = [
  { items: [0, 4], className: 'lg:col-span-5' },
  { items: [1, 5], className: 'lg:col-span-3 lg:mt-[120px]' },
  { items: [2, 3], className: 'lg:col-span-4 lg:mt-10' },
]
const heights = ['lg:h-[440px]', 'lg:h-[600px]', 'lg:h-[330px]', 'lg:h-[470px]', 'lg:h-[400px]', 'lg:h-[330px]']
const number = (i: number) => String(i + 1).padStart(2, '0')

export const DestinationRegionsBlock: React.FC<Props> = ({ eyebrow, heading, intro, regions, note, variant }) => (
  <section id="regions" className="bg-sand pt-[104px] pb-28">
    <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
      <div className="mb-16 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-[22px] lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-graphite uppercase">{eyebrow}</p>
          <h2 className="text-[clamp(38px,4vw,58px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
        </div>
        <p className="leading-relaxed whitespace-pre-line text-graphite lg:col-span-5 lg:col-start-8">{intro}</p>
      </div>

      {variant === 'vietnam' ? (
        <RegionsVietnam regions={regions} note={note} />
      ) : regions?.some((region) => region.category) ? (
        <RegionTiles regions={regions} />
      ) : (
        <>
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-x-6">
            {columns.map((column) => (
              <div key={column.className} className={`contents lg:flex lg:flex-col lg:gap-14 ${column.className}`}>
                {column.items.map((i) => {
                  const region = regions?.[i]
                  if (!region) return null
                  return (
                    // order keeps 01, 02, 03… on mobile
                    <a key={region.id} href="#map" data-region={i} style={{ order: i }} className="flex flex-col gap-3.5">
                      <div className={`relative h-80 overflow-hidden rounded-md ${heights[i]}`}>
                        <Media fill resource={region.image} imgClassName="object-cover" />
                        {region.tagline && (
                          <span className="absolute top-3.5 left-3.5 rounded-full border border-white/45 bg-black/35 px-3 py-1 text-[13px] font-semibold text-white backdrop-blur-md">
                            {region.tagline}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-baseline gap-3">
                          <span className="text-[13px] font-bold tracking-[0.08em] text-brand-deep">{number(i)}</span>
                          <h3 className={`leading-tight font-semibold tracking-[-0.025em] ${i === 0 ? 'text-[30px]' : 'text-2xl'}`}>{region.name}</h3>
                        </div>
                        <p className="text-[13px] font-medium">{region.places}</p>
                        <p className="text-[15px] leading-relaxed text-graphite">{region.description}</p>
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep">
                          See it on the map <ArrowRight className="size-4" />
                        </span>
                      </div>
                    </a>
                  )
                })}
              </div>
            ))}
          </div>

          {regions?.slice(6).map((region, i) => (
            <a key={region.id} href="#map" data-region={i + 6} className="relative mt-16 flex min-h-[420px] items-end overflow-hidden rounded-md text-white">
              <Media fill resource={region.image} imgClassName="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,30,36,0.78)_0%,rgba(10,30,36,0.35)_46%,transparent_70%)]" />
              <div className="relative flex max-w-[600px] flex-col gap-2.5 p-6 lg:p-12">
                <div className="flex items-baseline gap-3">
                  <span className="text-[13px] font-bold text-[#9CCBFA]">{number(i + 6)}</span>
                  <h3 className="text-[40px] leading-tight font-semibold tracking-[-0.03em]">{region.name}</h3>
                </div>
                <p className="text-sm font-medium">{region.places}</p>
                <p className="text-xl font-medium">{region.tagline}</p>
                <p className="text-[15px]">{region.description}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                  See it on the map <ArrowRight className="size-4" />
                </span>
              </div>
            </a>
          ))}
        </>
      )}

      {note && variant !== 'vietnam' && <p className="mt-20 max-w-[820px] border-t border-charcoal/15 pt-7 text-xl leading-normal font-medium">{note}</p>}
    </div>
  </section>
)