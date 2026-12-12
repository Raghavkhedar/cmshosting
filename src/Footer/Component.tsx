import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'

export async function Footer() {
  const { tagline, phone, email, columns, legal } = await getCachedGlobal('footer', 1)()

  return (
    <footer className="mt-auto border-t border-charcoal/15 bg-paper pt-[72px] pb-8">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]">
        <div className="grid gap-x-6 gap-y-9 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-3 lg:col-span-4">
            <Link href="/" className="inline-flex">
              <Logo className="h-16!" />
            </Link>
            <p className="max-w-[300px] text-[15px] leading-relaxed text-graphite">{tagline}</p>
            {(phone || email) && (
              <p className="text-sm leading-relaxed">
                {phone}
                {phone && email && <br />}
                {email}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-4 lg:col-span-7 lg:col-start-6">
            {columns?.map((column) => (
              <div key={column.id} className="flex flex-col gap-3">
                <h3 className="text-xs font-bold tracking-[0.14em] text-graphite uppercase">{column.title}</h3>
                <ul className="flex flex-col gap-2">
                  {column.links?.map(({ id, link }) => (
                    <li key={id}>
                      <CMSLink {...link} appearance="inline" className="inline-flex min-h-6 items-center text-[15px] hover:text-brand-deep" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-11 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-charcoal/15 pt-[18px] text-[13px] text-graphite">
          <span>© {new Date().getFullYear()} 7Stories. All rights reserved.</span>
          <span>{legal}</span>
        </div>
      </div>
    </footer>
  )
}