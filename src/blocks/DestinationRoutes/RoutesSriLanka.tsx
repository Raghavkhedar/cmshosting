import React from 'react'
import type { DestinationRoutesBlock } from '@/payload-types'
import { Media } from '@/components/Media'
import { getMediaUrl } from '@/utilities/getMediaUrl'

// One colour per route, and how many columns each card takes on desktop.
const accents = ['#B66D52', '#6FA75B', '#1F6B7A', '#7D7A3E']
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

type Props = {
  routes: DestinationRoutesBlock['routes']
  note: DestinationRoutesBlock['note']
}

export const RoutesSriLanka: React.FC<Props> = ({ routes, note }) => (
  <>
    <div className="grid gap-x-8 gap-y-[72px] lg:grid-cols-12 lg:items-start">
      {routes?.map((route, i) => {
        const map = typeof route.map === 'object' ? route.map : null
        const tall = i < 2

        return (
          <article key={route.id} className={`flex min-w-0 flex-col gap-[18px] ${spans[i % 4]}`}>
            <div className={`relative overflow-hidden rounded-[18px] ${tall ? 'h-[300px] sm:h-[380px]' : 'h-[300px] sm:h-[320px]'}`}>
              {route.images?.[0] && (
                <Media fill resource={route.images[0]} pictureClassName="absolute inset-0" imgClassName="object-cover" />
              )}
              {map?.url && (
                <div className="absolute right-3.5 bottom-3.5 w-[104px] rounded-2xl bg-[#F5F2EA] px-3.5 py-2.5 shadow-[0_10px_24px_rgba(0,0,0,0.18)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={getMediaUrl(map.url, map.updatedAt)} alt={map.alt || ''} className="block w-full" />
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2.5 border-l-[3px] pl-[18px]" style={{ borderColor: accents[i % 4] }}>
              <span className="text-xs font-semibold tracking-[0.14em] text-graphite">ROUTE {String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-[26px] leading-[1.15] font-semibold tracking-[-0.025em]">{route.title}</h3>
              <p className="text-[15px] leading-normal font-semibold">
                {route.stops?.split('→').map((stop, n) => (
                  <React.Fragment key={n}>
                    {n > 0 && <span aria-hidden="true" className="text-[#8A8270]"> → </span>}
                    {stop.trim()}
                  </React.Fragment>
                ))}
              </p>
              <p className="text-[15px] leading-relaxed text-graphite">{route.description}</p>
              {!!route.tags?.length && (
                <ul className="flex flex-wrap gap-1.5">
                  {route.tags.map((item) => (
                    <li
                      key={item.id}
                      className="inline-flex h-[26px] items-center rounded-full border border-charcoal/15 bg-white px-2.5 text-xs font-medium whitespace-nowrap dark:bg-card"
                    >
                      {item.tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        )
      })}
    </div>

    {note && (
      <div className="mt-[72px] grid gap-x-12 gap-y-4 rounded-[20px] bg-[#ECE6D9] px-8 py-7 text-[16px] leading-relaxed text-[#231F20] md:grid-cols-2">
        {note.split(/\n\s*\n/).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    )}
  </>
)
