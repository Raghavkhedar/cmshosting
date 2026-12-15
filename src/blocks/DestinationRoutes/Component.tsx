
import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationRoutesBlock as Props } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { RoutesSriLanka } from './RoutesSriLanka'
import { RoutesVietnam } from './RoutesVietnam'

export const DestinationRoutesBlock: React.FC<Props> = ({ eyebrow, heading, intro, routes, note, variant }) => (
  <section id="routes" className="pt-28 pb-[104px]">
    <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
      <div className="mb-12 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-x-6">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-graphite uppercase">{eyebrow}</p>
          <h2 className="text-[clamp(36px,3.6vw,52px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance whitespace-pre-line">{heading}</h2>
        </div>
        <p className="text-[17px] leading-relaxed whitespace-pre-line text-graphite lg:col-span-5 lg:col-start-8">{intro}</p>
      </div>

      {variant === 'sri-lanka' ? (
        <RoutesSriLanka routes={routes} note={note} />
      ) : variant === 'vietnam' ? (
        <RoutesVietnam routes={routes} />
      ) : (
      <div className="grid gap-6 lg:grid-cols-2">
        {routes?.map((route, i) => {
          const featured = i === 0
          const map = typeof route.map === 'object' ? route.map : null

          return (
            <article
              key={route.id}
              className={`grid content-start gap-5 rounded-[22px] border border-charcoal/15 bg-white p-[22px] dark:bg-card ${
                featured ? 'md:grid-cols-[1.2fr_1fr] md:gap-8 lg:col-span-2' : 'sm:grid-cols-[0.9fr_1fr]'
              }`}
            >
              <div className="flex flex-col gap-2.5">
                <div className={`flex items-center rounded-2xl bg-[#DCE7E7] p-3 ${featured ? 'h-full' : ''}`}>
                  {map?.url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={getMediaUrl(map.url, map.updatedAt)} alt={map.alt || ''} className="w-full" />
                  )}
                </div>
                {!featured && route.images?.[0] && (
                  <div className="relative h-24 overflow-hidden rounded-xl">
                    <Media fill resource={route.images[0]} pictureClassName="absolute inset-0" imgClassName="object-cover" />
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold tracking-[0.14em] text-brand-deep uppercase">
                  Route idea {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className={`leading-[1.1] font-semibold tracking-[-0.025em] ${featured ? 'text-[34px]' : 'text-2xl'}`}>{route.title}</h3>
                <p className="text-[15px] font-semibold">{route.stops}</p>
                <p className="text-[15px] leading-relaxed text-graphite">{route.description}</p>
                {route.why && (
                  <p className="border-t border-charcoal/15 pt-3 text-sm leading-normal">
                    <span className="font-bold">Why it works </span>
                    {route.why}
                  </p>
                )}
                {featured && (
                  <div className="grid grid-cols-2 gap-2.5">
                    {route.images?.map((image, n) => (
                      <div key={n} className="relative h-[170px] overflow-hidden rounded-xl">
                        <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
                      </div>
                    ))}
                  </div>
                )}
                {route.links?.map(({ link }, n) => (
                  <CMSLink key={n} {...link} appearance="inline" className="inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-brand-deep">
                    <ArrowRight className="size-4" />
                  </CMSLink>
                ))}
              </div>
            </article>
          )
        })}
      </div>
      )}

      {variant !== 'sri-lanka' && <p className="mt-4 text-xs text-graphite">{note}</p>}
    </div>
  </section>
)