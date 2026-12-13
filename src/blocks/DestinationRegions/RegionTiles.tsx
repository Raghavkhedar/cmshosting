import React from 'react'
import { ArrowRight } from 'lucide-react'
import type { DestinationRegionsBlock } from '@/payload-types'
import { Media } from '@/components/Media'

// bar and dot colour, then a darker shade for text
const categories = {
  coast: { label: 'Coast', colour: '#1F6B7A', ink: '#1F6B7A' },
  heritage: { label: 'Heritage', colour: '#B66D52', ink: '#8E4A33' },
  highlands: { label: 'Highlands', colour: '#2F654F', ink: '#2F654F' },
  tea: { label: 'Tea country', colour: '#6FA75B', ink: '#3F6E32' },
  wild: { label: 'Wild', colour: '#7D7A3E', ink: '#5C5A2C' },
}

// desktop size and position of regions 01 to 08
const tiles = [
  { grid: 'lg:order-3 lg:col-span-3', height: 'lg:h-[300px]' },
  { grid: 'lg:order-1 lg:col-span-7', height: 'lg:h-[520px]' },
  { grid: 'lg:order-5 lg:col-span-4', height: 'lg:h-[300px]' },
  { grid: 'lg:order-2 lg:col-span-5', height: 'lg:h-[520px]' },
  { grid: 'lg:order-4 lg:col-span-5', height: 'lg:h-[300px]' },
  { grid: 'lg:order-6 lg:col-span-6', height: 'lg:h-[400px]' },
  { grid: 'lg:order-7 lg:col-span-3', height: 'lg:h-[400px]' },
  { grid: 'lg:order-8 lg:col-span-3', height: 'lg:h-[400px]' },
]

export const RegionTiles: React.FC<{ regions: DestinationRegionsBlock['regions'] }> = ({ regions }) => (
  <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-12 lg:items-start">
    {regions?.map((region, i) => {
      const category = region.category ? categories[region.category] : null
      const tile = tiles[i] || { grid: 'lg:order-9 lg:col-span-4', height: 'lg:h-[300px]' }
      const ink = { color: category?.ink }

      return (
        <article key={region.id} className={`flex min-w-0 flex-col gap-5 ${tile.grid}`}>
          <div className={`relative h-80 overflow-hidden rounded-[18px] ${tile.height}`}>
            <Media fill resource={region.image} pictureClassName="absolute inset-0" imgClassName="object-cover" />
            <span className="absolute bottom-0 left-0 h-[5px] w-full" style={{ background: category?.colour }} />
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase dark:text-graphite!" style={ink}>
              <span className="size-2 rounded-sm" style={{ background: category?.colour }} />
              {String(i + 1).padStart(2, '0')}
              {category && ` · ${category.label}`}
            </span>
            <h3 className="text-[26px] leading-[1.1] font-semibold tracking-[-0.025em] text-balance">{region.name}</h3>
            <p className="text-sm font-medium dark:text-graphite!" style={ink}>{region.places}</p>
            <p className="text-[17px] leading-snug font-semibold">{region.tagline}</p>
            <p className="text-[15px] leading-relaxed text-graphite">{region.description}</p>
            {region.goodFor && (
              <p className="text-sm leading-normal text-graphite">
                <span className="font-semibold text-charcoal">A good fit for:</span> {region.goodFor}
              </p>
            )}
            <a href="#map" data-region={i} className="inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-brand-deep">
              See it on the map <ArrowRight className="size-4" />
            </a>
          </div>
        </article>
      )
    })}
  </div>
)