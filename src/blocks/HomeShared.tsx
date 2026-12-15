import React from 'react'
import { ArrowRight } from 'lucide-react'
import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'

type LinkProps = React.ComponentProps<typeof CMSLink>

export const Eyebrow: React.FC<{ children?: React.ReactNode; className?: string }> = ({ children, className }) =>
  children ? (
    <p className={cn('text-xs font-semibold tracking-[0.14em] text-graphite uppercase', className)}>{children}</p>
  ) : null

// light first part, bold second part, as in the design
export const Heading: React.FC<{
  light?: string | null
  bold?: string | null
  className?: string
  size?: string
  br?: boolean
}> = ({ light, bold, className, size = 'text-[clamp(32px,3.4vw,48px)]', br }) => (
  <h2 className={cn(size, 'leading-[1.06] font-light tracking-[-0.03em] text-balance', className)}>
    {light}
    {br ? <br /> : ' '}
    <span className="font-bold">{bold}</span>
  </h2>
)

const pills = {
  white: { outer: 'bg-white text-charcoal hover:bg-paper', dot: 'bg-brand text-white' },
  dark: { outer: 'bg-[#231F20] text-white hover:bg-black', dot: 'bg-brand text-white' },
  blue: { outer: 'bg-brand-deep text-white hover:bg-[#0F57AB]', dot: 'bg-white text-brand-deep' },
}

// round button with an arrow in a circle
export const PillLink: React.FC<{ link: LinkProps; tone?: keyof typeof pills; className?: string }> = ({
  link,
  tone = 'dark',
  className,
}) => (
  <CMSLink
    {...link}
    appearance="inline"
    className={cn(
      'group/pill inline-flex h-[54px] items-center gap-3.5 rounded-full pr-2 pl-6 text-[15px] leading-none font-semibold whitespace-nowrap transition-colors',
      pills[tone].outer,
      className,
    )}
  >
    <span className={cn('flex size-[38px] items-center justify-center rounded-full', pills[tone].dot)}>
      <ArrowRight className="size-4 transition-transform group-hover/pill:translate-x-[3px]" />
    </span>
  </CMSLink>
)

export const GhostPill: React.FC<{ link: LinkProps; dark?: boolean }> = ({ link, dark }) => (
  <CMSLink
    {...link}
    appearance="inline"
    className={cn(
      'inline-flex h-[54px] items-center rounded-full border px-6 text-[15px] leading-none font-semibold whitespace-nowrap transition-colors',
      dark ? 'border-white/75 bg-white/10 text-white hover:bg-white/25' : 'border-charcoal/55 hover:bg-charcoal/10',
    )}
  />
)

export const container = 'mx-auto max-w-[1440px] px-[clamp(20px,5vw,72px)]'
