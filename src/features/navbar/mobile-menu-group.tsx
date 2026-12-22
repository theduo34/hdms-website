"use client"

import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import type { NavItem } from "./nav-data"

const EASE = [0.16, 1, 0.3, 1] as const

/** A section with sub-pages in the mobile menu. Expands in place to show each page with its icon and description. */
export function MobileMenuGroup({
  index,
  item,
  open,
  onToggle,
  onNavigate,
}: {
  index: number
  item: NavItem
  open: boolean
  onToggle: () => void
  onNavigate: () => void
}) {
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
          <span className="text-[30px] font-bold leading-tight tracking-tight">{item.title}</span>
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
            <ul className="flex flex-col gap-1 pb-4 pl-7">
              {item.children?.map(({ title, href, body, icon: Icon }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE, delay: 0.05 + 0.05 * i } }}
                >
                  <Link
                    href={href}
                    onClick={onNavigate}
                    className="group flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-primary-foreground/10 focus-visible:bg-primary-foreground/10 focus-visible:outline-none"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-foreground/10">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[15px] font-bold">{title}</span>
                      <span className="text-[13px] text-primary-foreground/70">{body}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.li>
              ))}
              {item.footer && (
                <li>
                  <Link
                    href={item.footer.href}
                    onClick={onNavigate}
                    className="group mt-1 flex items-center justify-between rounded-2xl bg-primary-foreground/10 p-3.5 text-[15px] font-bold text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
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
