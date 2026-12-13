'use client'
import React, { useEffect, useState } from 'react'
import type { DestinationNavBlock as Props } from '@/payload-types'

export const DestinationNavBlock: React.FC<Props> = ({ label, items }) => {
  const [active, setActive] = useState('')

  // highlight the last section that has started in the top third of the screen
  useEffect(() => {
    const update = () => {
      let current = ''
      let closest = -Infinity
      items?.forEach(({ anchor }) => {
        const top = document.getElementById(anchor)?.getBoundingClientRect().top
        if (top !== undefined && top <= window.innerHeight / 3 && top > closest) {
          closest = top
          current = anchor
        }
      })
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [items])

  return (
    <nav aria-label="On this page" className="sticky top-[84px] z-40 border-b border-charcoal/15 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center gap-[30px] overflow-x-auto px-[clamp(20px,5vw,72px)]">
        <span className="flex-none border-r border-charcoal/15 pr-[30px] text-[13px] font-bold tracking-[0.14em] uppercase">
          {label}
        </span>
        {items?.map((item) => (
          <a
            key={item.id}
            href={`#${item.anchor}`}
            aria-current={active === item.anchor ? 'location' : undefined}
            className={`flex h-14 flex-none items-center border-b-[3px] pt-[3px] text-[15px] font-medium hover:text-charcoal ${
              active === item.anchor ? 'border-brand text-charcoal' : 'border-transparent text-graphite'
            }`}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  )
}