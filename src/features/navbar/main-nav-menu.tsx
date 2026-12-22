"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { navItems } from "./nav-data"
import { NavDropdownPanel } from "./nav-dropdown-panel"

const EASE = [0.16, 1, 0.3, 1] as const
const pill =
  "inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[14px] font-medium text-primary-foreground/75 transition-colors hover:bg-primary-foreground/12 hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary xl:px-3 xl:text-[15px]"
const pillActive = "bg-primary-foreground/12 text-primary-foreground"

/** Desktop (lg+) pill navigation. Dropdowns open on hover, focus or click, and close on Escape or outside click. */
export function MainNavMenu() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  // Links to a section (#) or a filtered view (?) are never marked as the current page
  const isActive = (href: string) => !/[#?]/.test(href) && (pathname === href || pathname.startsWith(`${href}/`))

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenMenu(null)
  }, [pathname])

  useEffect(() => {
    if (!openMenu) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenMenu(null)
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpenMenu(null)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("mousedown", onClick)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("mousedown", onClick)
    }
  }, [openMenu])

  const current = navItems.find((i) => i.title === openMenu)

  return (
    <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
      <div ref={ref} className="relative" onMouseLeave={() => setOpenMenu(null)}>
        <ul className="flex items-center gap-0 rounded-full border border-primary-foreground/12 bg-primary-foreground/[0.04] p-1 backdrop-blur-sm">
          {navItems.map((item) => {
            if (item.children) {
              const open = openMenu === item.title
              const id = `menu-${item.title.toLowerCase().replace(/\s+/g, "-")}`
              const childActive = item.children.some((c) => isActive(c.href))
              return (
                <li key={item.title}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={id}
                    onMouseEnter={() => setOpenMenu(item.title)}
                    onClick={() => setOpenMenu(open ? null : item.title)}
                    className={cn(pill, (open || childActive) && pillActive)}
                  >
                    {item.title}
                    <ChevronDown aria-hidden="true" className={cn("size-3.5 transition-transform duration-300", open && "rotate-180")} />
                  </button>
                </li>
              )
            }
            const active = isActive(item.href!)
            return (
              <li key={item.title}>
                <Link
                  href={item.href!}
                  onMouseEnter={() => setOpenMenu(null)}
                  onFocus={() => setOpenMenu(null)}
                  aria-current={active ? "page" : undefined}
                  className={cn(pill, active && pillActive)}
                >
                  {item.title}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Positioning wrapper; motion owns the inner element's transform */}
        <div className="pointer-events-none absolute left-1/2 top-full z-10 w-[540px] -translate-x-1/2">
          {/* One panel stays open while moving between menus; only its contents swap, so nothing stacks or jumps */}
          <AnimatePresence>
            {current?.children && (
              <motion.div
                key="panel"
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.22, ease: EASE }}
                style={{ transformOrigin: "top center" }}
                className="pointer-events-auto pt-2"
              >
                <motion.div
                  layout
                  transition={{ layout: { duration: 0.3, ease: EASE } }}
                  className="overflow-hidden rounded-[18px] border border-primary-foreground/10 bg-primary p-2 text-primary-foreground shadow-2xl shadow-black/30"
                >
                  <motion.div
                    key={current.title}
                    layout="position"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <NavDropdownPanel
                      item={current}
                      id={`menu-${current.title.toLowerCase().replace(/\s+/g, "-")}`}
                      onNavigate={() => setOpenMenu(null)}
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  )
}
