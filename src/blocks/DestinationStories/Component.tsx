'use client'
import React, { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import type { DestinationStoriesBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { StoriesVietnam } from './StoriesVietnam'

// Card sizes on desktop, in order. The grid fills them in left to right.
const sizes = [
  'sm:col-span-2 lg:col-span-6 lg:row-span-2',
  'lg:col-span-3',
  'lg:col-span-3 lg:row-span-2',
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-4',
  'lg:col-span-5',
]

export const DestinationStoriesBlock: React.FC<Props> = (props) =>
  props.variant === 'vietnam' ? <StoriesVietnam {...props} /> : <StoriesStandard {...props} />

const StoriesStandard: React.FC<Props> = ({ eyebrow, heading, intro, place, planUrl, stories }) => {
  const [selected, setSelected] = useState(0)
  const story = stories?.[selected]
  const number = (i: number) => String(i + 1).padStart(2, '0')

  return (
    <section id="stories" className="bg-[#231F20] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9CCBFA] uppercase">{eyebrow}</p>
            <h2 className="text-[clamp(36px,3.6vw,52px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
          </div>
          <p className="text-[17px] leading-relaxed whitespace-pre-line text-[#D9D5CB] lg:col-span-5">{intro}</p>
        </div>

        <div className="grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {stories?.map((item, i) => {
            const on = i === selected
            const big = i === 0

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => setSelected(i)}
                className={`group relative cursor-pointer overflow-hidden rounded-lg text-left ${sizes[i] || 'lg:col-span-3'} ${
                  on ? 'outline-2 outline-offset-[3px] outline-[#9CCBFA]' : ''
                }`}
              >
                <Media fill resource={item.image} pictureClassName="absolute inset-0" imgClassName="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,16,14,0.72)_0%,rgba(14,16,14,0.3)_30%,rgba(14,16,14,0.45)_50%,rgba(14,16,14,0.84)_72%,rgba(14,16,14,0.92)_100%)]" />
                <span className={`absolute flex items-center justify-between ${big ? 'inset-x-[26px] top-[26px]' : 'inset-x-4 top-4'}`}>
                  <span className="text-[13px] font-bold tracking-[0.1em]">{number(i)}</span>
                  <span className="flex size-[34px] items-center justify-center rounded-full border border-white/70">
                    {on ? <Check className="size-4" /> : <ArrowRight className="size-4" />}
                  </span>
                </span>
                <span className={`absolute flex flex-col gap-1.5 ${big ? 'inset-x-[26px] bottom-[26px]' : 'inset-x-4 bottom-4'}`}>
                  <span className={`leading-[1.05] font-semibold tracking-[-0.025em] ${big ? 'text-[38px]' : 'text-2xl'}`}>{item.title}</span>
                  <span className={`max-w-[380px] leading-snug font-medium ${big ? 'text-[17px]' : 'text-sm'}`}>{item.tagline}</span>
                  {big && <span className="max-w-[420px] text-[15px] leading-normal text-[#E6E1D7]">{item.description}</span>}
                </span>
              </button>
            )
          })}
        </div>

        {story && (
          <div aria-live="polite" className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/20 pt-6">
            <div className="flex max-w-[760px] flex-col gap-1">
              <span className="text-xs font-bold tracking-[0.14em] text-[#9CCBFA]">{number(selected)} · SELECTED</span>
              <p className="text-lg leading-normal">
                <span className="font-semibold">{story.title} in {place}.</span> {story.description}
              </p>
            </div>
            <a href={planUrl || '#jude'} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-[#9CCBFA]">
              Plan {story.title} with Jude
              <ArrowRight className="size-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
