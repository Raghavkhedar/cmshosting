'use client'
import React, { useState } from 'react'
import type { HomeHeroBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { GhostPill, PillLink, container } from '../HomeShared'

export const HomeHeroBlock: React.FC<Props> = ({ heading, headingBold, links, facts, slides }) => {
  const [active, setActive] = useState(0)

  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-[720px] flex-col overflow-hidden bg-[#22363C] text-white">
      {slides?.map((slide, i) => (
        <div key={slide.id} className={`absolute inset-0 transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}>
          <Media fill resource={slide.image} pictureClassName="absolute inset-0" imgClassName="object-cover" priority={i === 0} />
        </div>
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,16,20,0)_0%,rgba(10,16,20,0.06)_26%,rgba(10,16,20,0.16)_50%,rgba(10,16,20,0.8)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,16,20,0.5)_0%,rgba(10,16,20,0)_58%)]" />

      <div className="relative mt-auto pt-[200px] lg:pt-[280px]">
        <h1 className="mb-14 text-center text-[clamp(44px,5vw,72px)] leading-none font-light tracking-[-0.035em] text-balance">
          {heading}
          <br />
          <span className="font-bold">{headingBold}</span>
        </h1>
        <div className={container}>
          <div className="flex flex-wrap gap-3 pb-10">
            {links?.map(({ link, id }, i) =>
              i === 0 ? <PillLink key={id} link={link} tone="white" /> : <GhostPill key={id} link={link} dark />,
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-white/35 pt-3.5 pb-[22px]">
            <dl className="flex flex-wrap gap-x-12 gap-y-2">
              {facts?.map((fact) => (
                <div key={fact.id} className="flex flex-col gap-0.5">
                  <dt className="text-xs opacity-85">{fact.label}</dt>
                  <dd className="text-base leading-snug font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div role="group" aria-label="Featured destination" className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {slides?.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-pressed={i === active}
                  aria-label={`Show ${slide.label}`}
                  onClick={() => setActive(i)}
                  className={`flex min-h-11 items-center gap-2.5 ${i === active ? 'text-white' : 'text-white/80'}`}
                >
                  <span className="text-sm font-bold tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true" className={`block h-px bg-current transition-all duration-500 ${i === active ? 'w-14' : 'w-5'}`} />
                  <span className="text-sm font-medium">{slide.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
