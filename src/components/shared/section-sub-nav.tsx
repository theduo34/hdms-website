"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export type SubNavItem = { label: string; href: string }

/**
 * Row of links between the pages of one menu group (Academics, Campus Life, Community), right under the
 * page banner. Not sticky: pages with their own sticky filter bar would otherwise stack two bars.
 * The current page is near-black with a gold underline, like the Gallery tabs.
 */
export function SectionSubNav({ items, label }: { items: SubNavItem[]; label: string }) {
  const pathname = usePathname()

  return (
    <nav aria-label={label} className="site-container">
      <ul className="flex items-end overflow-x-auto border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item, i) => {
          const active = pathname === item.href
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-12 items-center px-5 py-3 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors md:px-7",
                  i === 0 && "pl-0 md:pl-0",
                  active ? "text-foreground" : "text-foreground/60 hover:text-foreground",
                )}
              >
                {item.label}
                {active && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-secondary" />}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
