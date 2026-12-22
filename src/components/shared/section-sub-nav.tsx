"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export type SubNavItem = { label: string; href: string }

/**
 * Sticky row of links between the pages of one menu group (Academics, Campus Life, Community).
 * Sticks just below the fixed site header (56px, 72px from md).
 */
export function SectionSubNav({ items, label }: { items: SubNavItem[]; label: string }) {
  const pathname = usePathname()

  return (
    <nav
      className="sticky top-14 z-40 border-b border-white/10 bg-primary/95 backdrop-blur-md md:top-[72px]"
      aria-label={label}
    >
      <div className="site-container scrollbar-none flex items-center overflow-x-auto">
        {items.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex-shrink-0 whitespace-nowrap border-b-2 px-4 py-4 text-[0.6rem] font-bold uppercase tracking-[0.22em] transition-all duration-300 md:px-5",
                active
                  ? "border-secondary text-secondary"
                  : "border-transparent text-white/35 hover:border-white/15 hover:text-white/65",
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
