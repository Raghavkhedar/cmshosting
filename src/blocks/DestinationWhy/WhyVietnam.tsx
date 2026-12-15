import React from 'react'
import type { DestinationWhyBlock as Props } from '@/payload-types'
import { Media } from '@/components/Media'

export const WhyVietnam: React.FC<Props> = ({ eyebrow, heading, body, points, image, note }) => (
  <section id="why" className="bg-sand py-[120px]">
    <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
      <div className="mb-16 grid gap-x-6 gap-y-10 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#5D5A52] uppercase">{eyebrow}</p>
          <h2 className="text-[clamp(34px,3.2vw,46px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
          <div className="flex flex-col gap-3">
            {body?.split(/\n\s*\n/).map((p, i) => (
              <p key={i} className="text-[17px] leading-relaxed text-[#5D5A52]">{p}</p>
            ))}
          </div>
        </div>
        <div className="relative h-[320px] overflow-hidden rounded-lg sm:h-[420px] lg:col-span-6 lg:col-start-7">
          <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
          {note && (
            <div className="absolute inset-x-4 bottom-4 flex flex-col gap-1 rounded-[14px] bg-[#F5F2EA]/95 px-4 py-3.5 text-[#231F20]">
              <span className="text-[11px] font-bold tracking-[0.12em] text-brand-deep">IN PRACTICE</span>
              <span className="text-sm leading-snug">{note}</span>
            </div>
          )}
        </div>
      </div>

      <ol className="relative grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        <span aria-hidden="true" className="absolute top-3.5 right-0 left-[15px] hidden h-0.5 bg-[repeating-linear-gradient(90deg,#1C85ED_0_8px,transparent_8px_16px)] lg:block" />
        {points?.map((point, i) => (
          <li key={point.id} className="relative flex flex-col gap-2.5 pt-11">
            <span className="absolute top-0 left-0 flex size-[30px] items-center justify-center rounded-full bg-[#1466C4] text-xs font-bold text-white shadow-[0_0_0_5px_var(--color-sand)]">{i + 1}</span>
            <h3 className="text-[19px] leading-tight font-semibold tracking-[-0.015em]">{point.title}</h3>
            <p className="text-sm leading-relaxed text-[#5D5A52]">{point.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
