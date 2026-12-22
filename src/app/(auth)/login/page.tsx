import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SchoolLogo } from '@/components/layout/school-logo'
import { headingStyle } from '@/styles/font'

export const metadata: Metadata = {
  title: 'HDM Heaven\'s Dew Montessori',
  description: 'HDM Heaven\'s Dew Montessori — Koforidua, Ghana.',
}

export default function LoginFallbackPage() {
  return (
    <div className="flex min-h-screen flex-col bg-primary lg:flex-row">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 lg:flex lg:w-1/2 xl:p-16">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-secondary opacity-[0.07]" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-secondary opacity-[0.07]" />
        <div className="relative z-10"><SchoolLogo size="lg" showName /></div>
        <div className="relative z-10 space-y-6">
          <div className="h-px w-10 bg-secondary" />
          <h1 className="text-4xl font-black italic leading-tight text-primary-foreground" style={headingStyle}>Nurturing minds,<br />shaping futures.</h1>
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/50">HDM Heaven&apos;s Dew Montessori — Koforidua, Ghana. A community grounded in Faith, Diligence and Excellence.</p>
        </div>
        <div className="relative z-10 flex gap-3 text-xs font-bold uppercase tracking-widest text-secondary"><span>Faith</span><span className="text-primary-foreground/20">·</span><span>Diligence</span><span className="text-primary-foreground/20">·</span><span>Excellence</span></div>
      </div>

      <div className="flex min-h-screen flex-1 flex-col rounded-t-[2rem] bg-background px-5 py-6 md:px-10 md:py-8 lg:rounded-l-[2.5rem] lg:rounded-t-none">
        <div className="flex items-center justify-between md:px-4 xl:px-10">
          <div className="flex items-center gap-3"><SchoolLogo size="md" /><span className="hidden text-sm font-bold text-foreground sm:inline">HDM Heaven&apos;s Dew Montessori</span></div>
          <Link href="/" className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-muted/35 px-3.5 py-2 text-xs font-medium text-foreground transition-[color,background-color,border-color] hover:border-primary/30 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />Back to HDM</Link>
        </div>
        <div className="flex flex-1 items-center justify-center text-center"><div className="max-w-md"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary/55">HDM Administration</p><h1 className="text-3xl font-bold text-foreground" style={headingStyle}>Welcome.</h1><p className="mt-4 text-sm leading-relaxed text-muted-foreground">To access this area, please use the secure link provided by your administrator.</p></div></div>
        <div className="flex items-center justify-between text-xs text-muted-foreground/55 md:px-4 xl:px-10"><p>© {new Date().getFullYear()} HDM Heaven&apos;s Dew Montessori</p><Link href="/contact" className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Contact Us</Link></div>
      </div>
    </div>
  )
}
