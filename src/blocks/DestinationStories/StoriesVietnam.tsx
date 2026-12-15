'use client'
import React, { useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import type { DestinationStoriesBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'

export const StoriesVietnam: React.FC<Props> = ({ eyebrow, heading, intro, place, planUrl, stories }) => {
  const [selected, setSelected] = useState(0)
  const story = stories?.[selected]

  return (
    <section id="stories" className="bg-[#231F20] pt-[120px] pb-[104px] text-white">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
        <div className="mb-11 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9CCBFA] uppercase">{eyebrow}</p>
            <h2 className="text-[clamp(36px,3.6vw,52px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            {intro?.split(/\n\s*\n/).map((p, i) => (
              <p key={i} className="text-[17px] leading-relaxed text-[#D9D5CB]">{p}</p>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 md:h-[560px] md:flex-row">
          {stories?.map((item, i) => {
            const on = i === selected
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                aria-expanded={on}
                onClick={() => setSelected(i)}
                className={`group relative block h-[220px] min-w-0 cursor-pointer overflow-hidden rounded-[14px] bg-[#2B2F2D] text-left transition-[flex-grow] duration-[600ms] ease-[cubic-bezier(.2,.7,.2,1)] md:h-full md:flex-shrink md:basis-0 ${
                  on ? 'md:grow-[5] max-md:h-[360px]' : 'md:grow'
                }`}
              >
                <Media fill resource={item.image} pictureClassName="absolute inset-0" imgClassName="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,14,14,0.62)_0%,rgba(12,14,14,0.22)_32%,rgba(12,14,14,0.5)_56%,rgba(12,14,14,0.9)_100%)]" />
                <span className="absolute inset-x-[18px] top-[18px] flex items-center justify-between">
                  <span className="text-[13px] font-bold tracking-[0.1em]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex size-8 items-center justify-center rounded-full border border-white/70">
                    <Plus className={`size-4 transition-transform ${on ? 'rotate-45' : ''}`} />
                  </span>
                </span>
                <span className="absolute inset-x-[18px] bottom-[18px] flex flex-col gap-2.5">
                  <span className={`leading-[1.05] font-semibold tracking-[-0.025em] ${on ? 'text-[40px]' : 'text-[17px]'}`}>{item.title}</span>
                  {on && <span className="block max-w-[440px] text-base leading-[1.55] text-[#EDE8DE]">{item.description}</span>}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/20 pt-[18px]">
          <span className="text-sm text-[#BFB9AE]">Select a story to see it in {place}.</span>
          {story && (
            <a href={planUrl || '#jude'} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-[#9CCBFA]">
              Plan {story.title} in {place} with Jude
              <ArrowRight className="size-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
