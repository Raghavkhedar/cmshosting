'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Menu, X } from 'lucide-react'

import type { Header } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'

export const HeaderClient: React.FC<{ data: Header }> = ({ data }) => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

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
          {navItems.map(({ link }, i) => (
            <CMSLink key={i} {...link} appearance="inline" />
          ))}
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
          {navItems.map(({ link }, i) => (
            <CMSLink key={i} {...link} appearance="inline" className="flex min-h-13 items-center" />
          ))}
        </nav>
      )}
    </header>
  )
}
