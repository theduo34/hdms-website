"use client"

import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { isActivePath, type NavItem } from "./nav-data"

const EASE = [0.16, 1, 0.3, 1] as const

/** Tree line: a vertical rail with a short branch to each page; the last page ends the rail. */
const branch =
  "relative before:absolute before:start-0 before:top-1/2 before:h-px before:w-4 before:bg-primary-foreground/25 after:absolute after:start-0 after:top-0 after:bottom-0 after:w-px after:bg-primary-foreground/25 first:after:-top-2 last:after:bottom-1/2 has-[[aria-current=page]]:before:h-0.5 has-[[aria-current=page]]:before:bg-secondary"

/** A section with sub-pages in the mobile menu. Expands in place; its pages hang off a connecting tree line. */
export function MobileMenuGroup({
  index,
  item,
  pathname,
  open,
  onToggle,
  onNavigate,
}: {
  index: number
  item: NavItem
  pathname: string
  open: boolean
  onToggle: () => void
  onNavigate: () => void
}) {
  const groupActive = item.children?.some((c) => isActivePath(pathname, c.href))
  const id = `mobile-${item.title.toLowerCase().replace(/\s+/g, "-")}`

  return (
    <div className="border-b border-primary-foreground/10">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="flex w-full items-center justify-between py-3.5 text-left focus-visible:outline-none"
      >
        <span className="flex items-baseline gap-3.5">
          <span className="font-mono text-[11px] text-secondary">{String(index).padStart(2, "0")}</span>
          <span className={cn("text-[30px] font-bold leading-tight tracking-tight", groupActive && "text-secondary")}>{item.title}</span>
        </span>
        <span className="grid size-10 place-items-center rounded-full bg-primary-foreground/10">
          <ChevronDown aria-hidden="true" className={cn("size-5 transition-transform duration-300", open && "rotate-180")} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            {/* Pages hang off a tree line under the group number; the current page gets a thicker gold branch */}
            <ul className="ms-1.5 pb-4">
              {item.children?.map(({ title, href, icon: Icon }, i) => {
                const active = isActivePath(pathname, href)
                return (
                  <motion.li
                    key={href}
                    className={branch}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE, delay: 0.05 + 0.05 * i } }}
                  >
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center gap-3 pe-2 ps-7 text-[17px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary",
                        active ? "font-semibold text-secondary" : "font-medium text-primary-foreground/75 hover:text-primary-foreground",
                      )}
                    >
                      <Icon aria-hidden="true" className="size-[18px] shrink-0" />
                      {title}
                    </Link>
                  </motion.li>
                )
              })}
              {item.footer && (
                <li className={branch}>
                  <Link
                    href={item.footer.href}
                    onClick={onNavigate}
                    className="group flex min-h-12 items-center gap-2 pe-2 ps-7 text-[17px] font-medium text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    {item.footer.title}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
