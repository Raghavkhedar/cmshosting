'use client'
import React, { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import type { HomeIntelligenceBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Eyebrow, Heading, container } from '../HomeShared'
import { homeMaps } from './home-maps'

export const HomeIntelligenceBlock: React.FC<Props> = ({ heading, headingBold, eyebrow, tabs }) => {
  const [active, setActive] = useState(0)
  const tab = tabs?.[active]
  const map = tab ? homeMaps[tab.map] : null

  return (
    <section id="intelligence" className="pt-20 pb-[84px]">
      <div className={container}>
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <Heading light={heading} bold={headingBold} />
          <div role="tablist" aria-label="Choose a destination" className="flex gap-7">
            {tabs?.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`border-b-2 py-2.5 text-[17px] leading-tight font-semibold transition-colors ${
                  i === active ? 'border-brand text-charcoal' : 'border-transparent text-graphite hover:text-charcoal'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {tab && map && (
          <div className="grid gap-x-6 gap-y-7 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div
                role="img"
                aria-label={`Illustrative map of ${tab.name}: ${map.markers.map((m) => m.label).join(', ')}.`}
                className="relative w-full overflow-hidden rounded-xl bg-[#DFE9F2]"
                style={{ aspectRatio: `${map.width} / ${map.height}` }}
              >
                <svg
                  viewBox={`0 0 ${map.width} ${map.height}`}
                  aria-hidden="true"
                  className="absolute inset-0 block size-full"
                  dangerouslySetInnerHTML={{ __html: map.svg }}
                />
                {map.markers.map((m) => (
                  <div key={m.n} className="absolute size-0" style={{ left: `${m.left}%`, top: `${m.top}%` }}>
                    <span className="absolute -top-[13px] -left-[13px] flex size-[26px] items-center justify-center rounded-full bg-brand-deep text-xs leading-none font-bold text-white shadow-[0_0_0_3px_rgba(247,243,236,0.92)]">
                      {m.n}
                    </span>
                    <span
                      className={`absolute -top-[11px] rounded-[3px] bg-white/90 px-[7px] py-0.5 text-[13px] leading-[18px] font-semibold whitespace-nowrap text-[#231F20] ${
                        m.side === 'right' ? 'right-5' : 'left-5'
                      }`}
                    >
                      {m.label}
                    </span>
                  </div>
                ))}
                <span className="absolute bottom-3.5 left-4 text-[11px] leading-snug font-medium text-[#3F4B57]">{tab.note}</span>
              </div>
            </div>

            <div className="flex flex-col lg:col-span-5 lg:pl-5">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h3 className="mt-2.5 mb-[18px] text-[30px] leading-[1.15] font-semibold tracking-[-0.025em]">{tab.title}</h3>
              <div className="flex flex-col border-b border-charcoal/15">
                {tab.rows?.map((row) => (
                  <div key={row.id} className="grid grid-cols-[128px_1fr_auto] items-baseline gap-3 border-t border-charcoal/15 py-[11px] text-sm leading-snug">
                    <span className="font-semibold">{row.label}</span>
                    <span className="text-graphite">{row.places}</span>
                    <span className="text-xs font-semibold text-brand-deep tabular-nums">{row.pins}</span>
                  </div>
                ))}
              </div>
              <CMSLink {...tab.link} label={null} appearance="inline" className="group mt-5 inline-flex min-h-6 items-center gap-2 self-start text-[15px] font-semibold text-brand-deep">
                {tab.link?.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-[3px]" />
              </CMSLink>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
