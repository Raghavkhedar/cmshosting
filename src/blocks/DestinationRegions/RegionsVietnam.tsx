import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationRegionsBlock } from '@/payload-types'
import { Media } from '@/components/Media'

type Props = {
  regions: DestinationRegionsBlock['regions']
  note: DestinationRegionsBlock['note']
}

// How the six regions sit on desktop: columns, offset, and whether the tile is a big photo or a card.
// `note` is where the paragraph goes (after region 04).
const layout = [
  { big: true, grid: 'lg:col-span-8', height: 'lg:h-[620px]', title: 'text-[40px]' },
  { big: true, grid: 'lg:col-span-4', height: 'lg:h-[620px]', title: 'text-[30px]' },
  { big: false, grid: 'lg:col-span-4 lg:mt-6' },
  { big: false, grid: 'lg:col-span-4 lg:mt-24' },
  { big: true, grid: 'lg:col-span-5 lg:mt-8', height: 'lg:h-[520px]', title: 'text-[30px]' },
  { big: true, grid: 'lg:col-span-7 lg:mt-8', height: 'lg:h-[520px]', title: 'text-[36px]' },
]
const number = (i: number) => String(i + 1).padStart(2, '0')
const tags = (text?: string | null) => text?.split(',').map((t) => t.trim()).filter(Boolean) ?? []

const noteBlock = (note?: string | null) =>
  note && (
    <div key="note" className="flex flex-col gap-[18px] pb-3 lg:col-span-4 lg:self-end lg:pl-3">
      <span aria-hidden="true" className="ml-1 hidden h-[120px] w-px bg-gradient-to-b from-brand to-brand/0 lg:block" />
      <p className="text-2xl leading-[1.35] font-medium tracking-[-0.015em]">{note}</p>
    </div>
  )

export const RegionsVietnam: React.FC<Props> = ({ regions, note }) => (
  <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12 lg:items-start">
    {regions?.flatMap((region, i) => {
      const spec = layout[i] ?? { big: false, grid: 'lg:col-span-4' }
      const items = tags(region.goodFor)

      const tile = spec.big ? (
        <a
          key={region.id}
          href="#map"
          data-region={i}
          className={`relative flex h-[520px] flex-col justify-end overflow-hidden rounded-md bg-[#22352A] text-white ${spec.grid} ${spec.height}`}
        >
          <Media fill resource={region.image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,18,20,0.55)_0%,rgba(10,18,20,0.05)_26%,rgba(10,18,20,0.3)_48%,rgba(10,18,20,0.88)_78%,rgba(10,18,20,0.94)_100%)]" />
          <span className="absolute top-7 left-7 text-[11px] font-semibold tracking-[0.12em] tabular-nums">{region.coordinates}</span>
          <span className="relative flex max-w-[640px] flex-col gap-2 p-7">
            <span className="flex items-baseline gap-2.5">
              <span className="text-[13px] font-bold tracking-[0.08em] text-[#9CCBFA] tabular-nums">{number(i)}</span>
              <span className={`leading-[1.08] font-semibold tracking-[-0.025em] ${spec.title}`}>{region.name}</span>
            </span>
            <span className="text-[13px] font-medium text-[#E6E1D7]">{region.places}</span>
            <span className="text-[19px] leading-[1.35] font-medium">{region.tagline}</span>
            <span className="text-[15px] leading-[1.55] text-[#E6E1D7]">{region.description}</span>
            {!!items.length && (
              <span className="mt-1 flex flex-col gap-1.5">
                <span className="text-[11px] font-bold tracking-[0.12em] text-[#C9DADB]">A GOOD FIT FOR</span>
                <span className="flex flex-wrap gap-1.5">
                  {items.map((t) => (
                    <span key={t} className="inline-flex h-[26px] items-center rounded-full border border-white/30 bg-white/14 px-2.5 text-xs font-medium whitespace-nowrap">{t}</span>
                  ))}
                </span>
              </span>
            )}
          </span>
        </a>
      ) : (
        <a key={region.id} href="#map" data-region={i} className={`flex flex-col gap-3.5 ${spec.grid}`}>
          <span className="relative block h-[300px] overflow-hidden rounded-md bg-[#22352A]">
            <Media fill resource={region.image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
            <span className="absolute top-3.5 left-3.5 inline-flex h-[26px] items-center rounded-full border border-white/45 bg-white/18 px-2.5 text-xs font-semibold tracking-[0.04em] text-white tabular-nums backdrop-blur-md">
              {region.coordinates}
            </span>
          </span>
          <span className="flex flex-col gap-[7px]">
            <span className="flex items-baseline gap-2.5">
              <span className="text-[13px] font-bold tracking-[0.08em] text-brand-deep tabular-nums">{number(i)}</span>
              <span className="text-2xl leading-[1.08] font-semibold tracking-[-0.025em]">{region.name}</span>
            </span>
            <span className="text-[13px] font-medium text-[#4A4B42] dark:text-graphite">{region.places}</span>
            <span className="text-base leading-[1.35] font-medium">{region.tagline}</span>
            <span className="text-[15px] leading-[1.6] text-graphite">{region.description}</span>
            {!!items.length && (
              <span className="mt-0.5 flex flex-col gap-1.5">
                <span className="text-[11px] font-bold tracking-[0.12em] text-graphite">A GOOD FIT FOR</span>
                <span className="flex flex-wrap gap-1.5">
                  {items.map((t) => (
                    <span key={t} className="inline-flex h-[26px] items-center rounded-full border border-charcoal/15 bg-white px-2.5 text-xs font-medium whitespace-nowrap text-[#231F20]">{t}</span>
                  ))}
                </span>
              </span>
            )}
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep">
              See it on the map <ArrowRight className="size-4" />
            </span>
          </span>
        </a>
      )

      // the paragraph sits right after region 04
      return i === 3 ? [tile, noteBlock(note)] : [tile]
    })}
  </div>
)
