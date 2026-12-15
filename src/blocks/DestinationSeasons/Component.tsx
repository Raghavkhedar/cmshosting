import React from 'react'
import type { DestinationSeasonsBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { months } from './config'
import { SeasonsPicker } from './SeasonsPicker'
import { SeasonsCalendar } from './SeasonsCalendar'

const look = {
  drier: { tile: 'bg-[#F3E3D3]', bar: 'h-[5px] bg-[#B66D52]', word: 'text-[#7A4632]', label: 'Drier' },
  wetter: { tile: 'bg-[#D5E4E6]', bar: 'h-[9px] bg-[#356A78]', word: 'text-[#24505C]', label: 'Wetter' },
}

export const DestinationSeasonsBlock: React.FC<Props> = (props) =>
  props.mode === 'picker' ? <SeasonsPicker {...props} /> : props.mode === 'calendar' ? <SeasonsCalendar {...props} /> : <SeasonsBars {...props} />

const SeasonsBars: React.FC<Props> = ({ eyebrow, heading, intro, zones, seasons, note }) => (
  <section id="seasons" className="bg-sand py-[104px]">
    <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
      <div className="mb-11 grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-x-6">
        <div className="flex flex-col gap-[18px] lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-graphite uppercase">{eyebrow}</p>
          <h2 className="text-[clamp(36px,3.8vw,54px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
        </div>
        <p className="text-[17px] leading-relaxed whitespace-pre-line text-graphite lg:col-span-5 lg:col-start-8">{intro}</p>
      </div>

      <div className="flex flex-col gap-[14px]">
        {zones?.map((zone) => (
          <div key={zone.id} className="flex flex-col gap-2">
            {zone.name && <h3 className="text-lg font-semibold">{zone.name}</h3>}
            <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
              {months.map((month) => {
                const state = zone.wetMonths?.includes(month as 'Jan') ? look.wetter : look.drier
                return (
                  <li key={month} className={`flex flex-col gap-2 rounded-[10px] px-3 py-3.5 ${state.tile}`}>
                    <span className="text-[15px] font-semibold text-[#231F20]">{month}</span>
                    <span aria-hidden="true" className={`block rounded-[3px] ${state.bar}`} />
                    <span className={`text-[11px] font-semibold ${state.word}`}>{state.label}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-graphite">
          {seasons?.map((season) => (
            <span key={season.id} className="inline-flex items-center gap-2">
              <span className={`w-[22px] rounded-[3px] ${look[season.state].bar}`} />
              {look[season.state].label}, {season.dates}
            </span>
          ))}
          <span>{note}</span>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {seasons?.map((season) => (
          <article key={season.id} className="flex flex-col overflow-hidden rounded-[20px] border border-charcoal/15 bg-white dark:bg-card">
            <div className="relative h-[260px]">
              <Media fill resource={season.image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
            </div>
            <div className="flex flex-col gap-2.5 p-7">
              <span className="text-xs font-bold tracking-[0.14em] text-graphite uppercase">{season.dates}</span>
              <h3 className="text-[26px] leading-[1.15] font-semibold tracking-[-0.025em]">{season.title}</h3>
              {season.text?.split(/\n\s*\n/).map((p, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-graphite">{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)