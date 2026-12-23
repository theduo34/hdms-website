'use client'

import { usePathname } from 'next/navigation'
import { NavBar } from './nav-bar'

const CHROME_FREE_PREFIXES = ['/admin', '/login']

/** `footer` is passed in from the root layout so it stays a server component. */
export function SiteLayout({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  const pathname = usePathname()
  const isChromeFree = CHROME_FREE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + '/'),
  )

  if (isChromeFree) return <>{children}</>

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-20 rounded-md bg-secondary px-4 py-3 text-sm font-bold text-secondary-foreground shadow-lg transition-transform focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Skip to content
      </a>
      <NavBar />
      <div id="main-content">{children}</div>
      {footer}
    </>
  )
}
