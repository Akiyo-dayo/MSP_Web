import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { FourPointStar } from '@/components/BrandMarks'
import { Link } from '@/lib/router'

interface PageHeaderProps {
  kicker: string
  title: string
  latin: string
  description: string
  children?: ReactNode
  backTo?: string
  backLabel?: string
}

export function PageHeader({ kicker, title, latin, description, children, backTo = '/', backLabel = '返回中继站首页' }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden pb-10 pt-[116px] sm:pb-14 sm:pt-[140px]">
      {/* Subtle orbital watermark */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-16 hidden h-[380px] w-[380px] opacity-35 lg:block">
        <svg viewBox="0 0 380 380" className="h-full w-full">
          <circle cx="190" cy="190" r="176" fill="none" stroke="rgba(197,174,121,0.28)" strokeWidth="1" />
          <circle cx="190" cy="190" r="142" fill="none" stroke="rgba(197,174,121,0.18)" strokeWidth="1" strokeDasharray="3 7" />
          <circle cx="190" cy="190" r="104" fill="none" stroke="rgba(197,174,121,0.14)" strokeWidth="1" />
          <circle cx="190" cy="14" r="3.5" fill="#D23642" />
        </svg>
      </div>

      <div className="shell relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <Link
            to={backTo}
            className="inline-flex min-h-[38px] items-center gap-2 text-stone transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-gold" />
            {backLabel}
          </Link>
          <span className="font-mono text-[10px] tracking-[0.22em] text-stone">SPACETREK COLLECTIVE · LAHAI-ROI</span>
        </div>

        <div className="mt-8 max-w-[820px]">
          <p className="section-kicker">
            <FourPointStar size={10} />
            {kicker}
          </p>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <h1 className="font-serif text-4xl font-bold leading-tight text-pearl sm:text-6xl">{title}</h1>
            <span className="font-latin-italic text-2xl text-gold sm:text-3xl">{latin}</span>
          </div>
          <p className="mt-5 max-w-[64ch] text-base leading-[1.85] text-stone sm:text-lg">{description}</p>

          {children && <div className="mt-8 flex flex-wrap items-center gap-3.5">{children}</div>}
        </div>
      </div>
    </section>
  )
}
