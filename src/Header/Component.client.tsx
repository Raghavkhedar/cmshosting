'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'

import type { Header } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'

export const HeaderClient: React.FC<{ data: Header }> = ({ data }) => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  // index of a dropdown the visitor just chose from; keeps it shut until the mouse leaves
  const [closedMenu, setClosedMenu] = useState<number | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = data?.navItems || []
  const clear = !scrolled && !open

  return (
    <header
      className={`sticky top-0 z-50 bg-paper/95 text-charcoal backdrop-blur-md transition-colors in-[body:has([data-hero])]:-mb-[84px] ${
        clear ? 'in-[body:has([data-hero])]:bg-transparent in-[body:has([data-hero])]:text-white' : ''
      }`}
    >
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between gap-5 px-[clamp(20px,5vw,72px)]">
        <Link href="/" className="flex h-12 items-center rounded-full bg-white/95 pr-3.5 pl-0.5 shadow-md">
          <Logo loading="eager" priority="high" />
        </Link>

        <nav aria-label="Primary" className="hidden gap-[clamp(18px,2.6vw,40px)] text-[15px] font-medium min-[1060px]:flex">
          {navItems.map(({ link, dropdown }, i) =>
            dropdown?.length ? (
              <div key={i} className="group relative flex items-center gap-1" onMouseLeave={() => setClosedMenu(null)}>
                <CMSLink {...link} appearance="inline" />
                <ChevronDown aria-hidden="true" className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
                {/* the padding keeps the menu open while the mouse moves down to it */}
                <div
                  onClick={() => {
                    setClosedMenu(i)
                    ;(document.activeElement as HTMLElement | null)?.blur()
                  }}
                  className={`absolute top-full left-0 pt-4 transition-all ${
                    closedMenu === i
                      ? 'invisible opacity-0'
                      : 'invisible opacity-0 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100'
                  }`}
                >
                  <div className="flex min-w-52 flex-col rounded-2xl bg-paper p-2 text-charcoal shadow-xl">
                    {dropdown.map((item) => (
                      <CMSLink key={item.id} {...item.link} appearance="inline" className="rounded-[10px] px-3.5 py-2.5 whitespace-nowrap hover:bg-brand/10" />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <CMSLink key={i} {...link} appearance="inline" />
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <CMSLink
            {...data?.cta}
            appearance="inline"
            className="inline-flex h-12 items-center gap-3.5 rounded-full bg-brand-deep pr-[7px] pl-6 text-[15px] font-semibold whitespace-nowrap text-white"
          >
            <span className="flex size-[34px] items-center justify-center rounded-full bg-white text-brand-deep">
              <ArrowRight className="size-4" />
            </span>
          </CMSLink>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex size-11 items-center justify-center min-[1060px]:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Primary, mobile"
          onClick={() => setOpen(false)}
          className="mx-3 flex flex-col rounded-2xl bg-paper px-5 py-2 text-lg font-medium text-charcoal shadow-xl min-[1060px]:hidden"
        >
          {navItems.map(({ link, dropdown }, i) => (
            <React.Fragment key={i}>
              <CMSLink {...link} appearance="inline" className="flex min-h-13 items-center" />
              {dropdown?.map((item) => (
                <CMSLink key={item.id} {...item.link} appearance="inline" className="flex min-h-11 items-center pl-5 text-base text-graphite" />
              ))}
            </React.Fragment>
          ))}
        </nav>
      )}
    </header>
  )
}
