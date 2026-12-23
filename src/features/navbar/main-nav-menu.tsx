"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { isGroupActive, navItems } from "./nav-data"
import { NavDropdownPanel } from "./nav-dropdown-panel"

const EASE = [0.16, 1, 0.3, 1] as const
const menuId = (title: string) => `menu-${title.toLowerCase().replace(/\s+/g, "-")}`

/**
 * Desktop (lg+) pill navigation.
 * A soft pill slides to whichever item is hovered or focused, then rests on the open menu,
 * then on the group of the current page (shown in gold). Dropdowns open on hover, focus or
 * click and close on Escape or outside click.
 */
export function MainNavMenu() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  const activeGroup = navItems.find((i) => isGroupActive(pathname, i))?.title ?? null
  const lit = hovered ?? openMenu ?? activeGroup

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
        <LayoutGroup id="desktop-nav">
          <ul
            className="flex items-center gap-0.5 rounded-full border border-primary-foreground/12 bg-primary-foreground/[0.04] p-1 backdrop-blur-sm"
            onMouseLeave={() => setHovered(null)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHovered(null)}
          >
            {navItems.map((item) => {
              const open = openMenu === item.title
              const active = activeGroup === item.title
              return (
                <li key={item.title} onMouseEnter={() => setHovered(item.title)} onFocus={() => setHovered(item.title)}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={menuId(item.title)}
                    onMouseEnter={() => setOpenMenu(item.title)}
                    onClick={() => setOpenMenu(open ? null : item.title)}
                    className={cn(
                      "relative isolate inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-[14px] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary min-[1120px]:px-3 xl:px-3.5 xl:text-[15px]",
                      active ? "text-secondary" : lit === item.title ? "text-primary-foreground" : "text-primary-foreground/70",
                    )}
                  >
                    {lit === item.title && (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden="true"
                        initial={false}
                        transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                        className="absolute inset-0 -z-10 rounded-full bg-primary-foreground/12 ring-1 ring-primary-foreground/10"
                      />
                    )}
                    {item.title}
                    <ChevronDown aria-hidden="true" className={cn("size-3.5 opacity-70 transition-transform duration-300", open && "rotate-180")} />
                  </button>
                </li>
              )
            })}
          </ul>
        </LayoutGroup>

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
                  className="overflow-hidden rounded-[18px] border border-foreground/10 bg-background p-2 text-foreground shadow-2xl shadow-black/20"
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
                      id={menuId(current.title)}
                      pathname={pathname}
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
