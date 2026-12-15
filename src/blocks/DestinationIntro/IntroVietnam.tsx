import React from 'react'
import type { DestinationIntroBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { vietnamOutline } from './vietnam-outline'

export const IntroVietnam: React.FC<Props> = ({
  heading, body, image, imageLabel, place, coordinates, outlineNote, factsTitle, facts,
}) => {
  const paragraphs = body?.split(/\n\s*\n/) ?? []

  return (
    <section id="intro" className="pt-20 pb-28 lg:pt-[120px]">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="flex items-center gap-2.5 text-xs font-medium tracking-[0.12em] text-graphite uppercase tabular-nums">
              <span aria-hidden="true" className="size-[7px] rounded-full bg-brand shadow-[0_0_0_3px_rgba(28,133,237,0.18)]" />
              <span className="font-semibold text-charcoal">{place}</span>
              <span>{coordinates}</span>
            </p>
            <h2 className="text-[clamp(38px,3.8vw,56px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
            <div className="flex flex-col gap-4">
              {paragraphs.map((p, i) => (
                <p key={i} className={`text-[17px] leading-relaxed text-pretty ${i === 0 || i === paragraphs.length - 1 ? 'font-medium text-charcoal' : 'text-graphite'}`}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Outline of the country, with the distance marked beside it */}
          <div className="relative z-10 hidden pt-10 pl-2 lg:col-span-2 lg:block">
            <div role="img" aria-label="Outline of Vietnam with Hanoi, Da Nang and Ho Chi Minh City marked" className="relative aspect-[220/422] w-full">
              <svg viewBox={vietnamOutline.viewBox} aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
                <path d={vietnamOutline.outline} fill="#214C56" />
                <path d={vietnamOutline.ruler} stroke="#B66D52" strokeWidth="1.5" fill="none" />
                {vietnamOutline.cities.map((c) => (
                  <circle key={c.name} cx={c.x} cy={c.y} r="4" fill="#F5F2EA" stroke="#214C56" strokeWidth="2" />
                ))}
              </svg>
              {vietnamOutline.cities.map((c) => (
                <span
                  key={c.name}
                  className="absolute rounded bg-[rgba(245,242,234,0.92)] px-1.5 py-px text-xs font-semibold whitespace-nowrap text-[#231F20]"
                  style={{ left: `${c.left}%`, top: `${c.top}%`, transform: c.before ? 'translate(-112%, -50%)' : 'translate(12px, -50%)' }}
                >
                  {c.name}
                </span>
              ))}
              {outlineNote && (
                <span
                  className="absolute text-xs font-bold tracking-[0.12em] whitespace-nowrap text-[#8A4A33]"
                  style={{ left: '97.3%', top: '50%', transform: 'translate(10px, -50%) rotate(90deg)', transformOrigin: 'left center' }}
                >
                  {outlineNote}
                </span>
              )}
            </div>
          </div>

          <div className="relative h-[460px] overflow-hidden rounded-sm lg:col-span-5 lg:h-[760px]">
            <Media fill resource={image} imgClassName="object-cover" />
            {imageLabel && (
              <span className="absolute top-4 left-4 inline-flex h-[30px] items-center rounded-full border border-white/45 bg-white/20 px-3 text-xs font-semibold tracking-[0.04em] text-white backdrop-blur-md">
                {imageLabel}
              </span>
            )}
          </div>
        </div>

        <div className="mt-[72px] flex flex-col gap-3">
          <h3 className="text-xl font-semibold tracking-[-0.02em]">{factsTitle}</h3>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-10 border-b border-charcoal/15">
            {facts?.map((f) => (
              <div key={f.id} className="grid grid-cols-[150px_1fr] items-baseline gap-x-4 gap-y-1 border-t border-charcoal/15 py-[13px]">
                <dt className="text-xs font-semibold tracking-[0.1em] text-graphite uppercase">{f.label}</dt>
                <dd className="text-base leading-snug font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
