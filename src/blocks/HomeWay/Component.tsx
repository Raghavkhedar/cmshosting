import React from 'react'
import type { HomeWayBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'
import { Eyebrow, Heading, container } from '../HomeShared'

export const HomeWayBlock: React.FC<Props> = ({ eyebrow, heading, headingBold, steps, image }) => (
  <section id="our-way" className="bg-sand py-[76px] pb-20">
    <div className={container}>
      <div className="grid items-center gap-x-6 gap-y-9 lg:grid-cols-12">
        <div className="relative h-[540px] overflow-hidden rounded-[10px] bg-[#D9D2C4] lg:col-span-5">
          <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
        </div>
        <div className="flex flex-col lg:col-span-6 lg:col-start-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading light={heading} bold={headingBold} size="text-[clamp(30px,3.2vw,46px)]" className="mt-4 mb-7" />
          <ol className="flex flex-col border-b border-charcoal/15">
            {steps?.map((step, i) => (
              <li key={step.id} className="grid grid-cols-[56px_1fr] items-baseline gap-2 border-t border-charcoal/15 py-5">
                <span className="text-[13px] font-semibold tracking-[0.1em] text-brand-deep tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-2xl leading-tight font-semibold tracking-[-0.02em]">{step.title}</h3>
                  <p className="text-base leading-normal text-graphite">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
)
