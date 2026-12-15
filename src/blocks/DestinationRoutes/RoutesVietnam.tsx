import React from 'react'
import type { DestinationRoutesBlock } from '@/payload-types'
import { Media } from '@/components/Media'
import { vietnamRoutes } from './vietnam-routes'

// card colours in page order: card background, text, small label, tag pill, soft text
const looks = [
  { card: 'bg-[#22352A] text-white border-transparent', label: 'text-[#9CCBFA]', tag: 'border-white/30 bg-white/14 text-white', soft: 'text-[#D6E2D8]' },
  { card: 'bg-white text-[#231F20] border-[#231F20]/10', label: 'text-[#1466C4]', tag: 'border-[#231F20]/14 bg-white', soft: 'text-[#5D5A52]' },
  { card: 'bg-[#F3E6DD] text-[#231F20] border-[#231F20]/10', label: 'text-[#B66D52]', tag: 'border-[#231F20]/14 bg-white', soft: 'text-[#5D5A52]' },
  { card: 'bg-[#367C76] text-white border-transparent', label: 'text-white', tag: 'border-white/30 bg-white/14 text-white', soft: 'text-[#E1EFEC]' },
]

const sideClass = { before: 'right-3.5 top-[-10px]', after: 'left-3.5 top-[-10px]', below: 'left-0 top-[13px] -translate-x-1/2' }

export const RoutesVietnam: React.FC<{ routes: DestinationRoutesBlock['routes'] }> = ({ routes }) => (
  <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
    {routes?.slice(0, 4).map((route, i) => {
      const look = looks[i]
      const map = vietnamRoutes[i]
      const wide = i === 3
      return (
        <div key={route.id} className={wide ? 'lg:col-span-12' : 'lg:col-span-4'}>
          <article
            className={`h-full rounded-[22px] border ${look.card} ${
              wide ? 'grid items-center gap-7 p-7 md:grid-cols-[1.1fr_1fr_0.8fr] rounded-3xl' : 'flex flex-col gap-[18px] p-6'
            }`}
          >
            <div className="relative w-full overflow-hidden rounded-xl" style={{ aspectRatio: `${map.width} / ${map.height}`, background: map.background }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/maps/vietnam-route-${i + 1}.svg`} alt="" className="absolute inset-0 size-full" />
              {map.pins.map((pin, n) => (
                <div key={pin.name} className="absolute size-0" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
                  <span
                    className="absolute -top-[11px] -left-[11px] flex size-[22px] items-center justify-center rounded-full text-[11px] font-bold text-white shadow-[0_0_0_2px_#fff]"
                    style={{ background: pin.color }}
                  >
                    {n + 1}
                  </span>
                  <span className={`absolute rounded bg-white/90 px-[7px] text-xs leading-[18px] font-semibold whitespace-nowrap text-[#231F20] ${sideClass[pin.side as keyof typeof sideClass]}`}>
                    {pin.name}
                  </span>
                </div>
              ))}
            </div>

            <div className={`flex flex-col ${wide ? 'gap-2.5' : 'gap-2'}`}>
              <span className={`flex items-center justify-between gap-3 text-xs font-bold tracking-[0.14em] ${look.label}`}>
                <span>ROUTE IDEA {route.idea}</span>
                <span className="font-semibold tracking-[0.06em] uppercase">{route.kind}</span>
              </span>
              <h3 className={`font-semibold ${wide ? 'text-[34px] leading-[1.06] tracking-[-0.03em]' : 'text-[26px] leading-[1.08] tracking-[-0.025em]'}`}>{route.title}</h3>
              <p className={`font-semibold ${wide ? 'text-base' : 'text-[15px]'}`}>{route.stops}</p>
              <p className={`${wide ? 'text-base' : 'text-[15px]'} leading-[1.55] ${look.soft} ${wide ? 'mb-1' : 'mt-0.5 mb-1'}`}>{route.description}</p>
              {!!route.tags?.length && (
                <ul className="flex flex-wrap gap-1.5">
                  {route.tags.map((t) => (
                    <li key={t.id} className={`inline-flex h-[26px] items-center rounded-full border px-2.5 text-xs font-medium whitespace-nowrap ${look.tag}`}>
                      {t.tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={wide ? 'flex flex-col gap-2.5' : 'order-last grid grid-cols-2 gap-2'}>
              {route.images?.map((image, n) => (
                <div key={n} className={`relative overflow-hidden ${wide ? 'h-[170px] rounded-xl' : 'h-[120px] rounded-[10px]'}`}>
                  <Media fill resource={image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
                </div>
              ))}
            </div>
          </article>
        </div>
      )
    })}
  </div>
)
