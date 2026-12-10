import React from 'react'
import type { DestinationNavBlock as Props } from '@/payload-types'

export const DestinationNavBlock: React.FC<Props> = ({ label, items }) => (
  <nav aria-label="On this page" className="sticky top-[84px] z-40 border-b border-charcoal/15 bg-paper/95 backdrop-blur-md">
    <div className="mx-auto flex max-w-[1440px] items-center gap-[30px] overflow-x-auto px-[clamp(20px,5vw,72px)]">
      <span className="flex-none border-r border-charcoal/15 pr-[30px] text-[13px] font-bold tracking-[0.14em] uppercase">
        {label}
      </span>
      {items?.map((item) => (
        <a key={item.id} href={`#${item.anchor}`} className="flex h-14 flex-none items-center text-[15px] font-medium text-graphite hover:text-charcoal">
          {item.label}
        </a>
      ))}
    </div>
  </nav>
)
