import React from 'react'
import { ArrowRight, Banknote, Compass, Landmark, Plane, ShieldCheck, Utensils } from 'lucide-react'
import type { DestinationGuideBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'

const icons = [Plane, Compass, Banknote, Utensils, Landmark, ShieldCheck]

export const GuideVietnam: React.FC<Props> = ({ place, coordinates, heading, intro, links, topics }) => (
  <section id="guide" className="pt-[120px] pb-28">
    <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
      <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col items-start gap-[22px] lg:sticky lg:top-[170px] lg:col-span-4">
          <p className="flex items-center gap-2.5 text-xs font-medium tracking-[0.12em] text-[#5D5A52] uppercase tabular-nums">
            <span aria-hidden="true" className="size-[7px] rounded-full bg-[#1C85ED] shadow-[0_0_0_3px_rgba(28,133,237,0.18)]" />
            <span className="font-semibold text-[#231F20]">{place}</span>
            <span>{coordinates}</span>
          </p>
          <h2 className="text-[clamp(34px,3.2vw,46px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">{heading}</h2>
          <div className="flex flex-col gap-2.5">
            {intro?.split(/\n\s*\n/).map((p, i) => (
              <p key={i} className="text-[17px] leading-relaxed text-[#5D5A52]">{p}</p>
            ))}
          </div>
          {links?.map(({ link }, i) => (
            <CMSLink key={i} {...link} appearance="inline" className="inline-flex h-[54px] items-center gap-3.5 rounded-full bg-brand-deep pr-[7px] pl-6 text-base font-semibold text-white">
              <span className="flex size-10 items-center justify-center rounded-full bg-white text-brand-deep">
                <ArrowRight className="size-4" />
              </span>
            </CMSLink>
          ))}
        </div>

        <div className="grid gap-px overflow-hidden rounded-[20px] border border-[#231F20]/12 bg-[#231F20]/12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {topics?.map((topic, i) => {
            const Icon = icons[i % icons.length]
            return (
              <article key={topic.id} className="flex flex-col gap-2.5 bg-white p-6">
                <div className="flex items-center justify-between">
                  <Icon className="size-[22px] text-brand-deep" strokeWidth={1.6} />
                  <span className="text-xs font-bold text-[#5D5A52] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-1.5 text-[19px] leading-tight font-semibold tracking-[-0.015em]">{topic.title}</h3>
                <p className="text-sm leading-relaxed text-[#4E4B44]">{topic.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  </section>
)
