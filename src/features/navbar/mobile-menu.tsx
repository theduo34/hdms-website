"use client"

import { usePathname } from "next/navigation"
import { useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, Phone } from "lucide-react"
import { contact } from "@/features/footer/footer-data"
import { isActivePath, isGroupActive, navItems } from "./nav-data"
import { MobileMenuGroup } from "./mobile-menu-group"
import { MobileMenuLink } from "./mobile-menu-link"

const EASE = [0.16, 1, 0.3, 1] as const
const PORTAL_URL = "https://portal.hdm.edu.gh"

/** Staggered rise-in for each row as the menu opens. */
const rowMotion = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.3 + 0.06 * i } },
  exit: { opacity: 0, y: 12, transition: { duration: 0.2 } },
})

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const pathname = usePathname()
  // The group holding the current page starts open
  const [openGroup, setOpenGroup] = useState<string | null>(
    () => navItems.find((i) => i.children && isGroupActive(pathname, i))?.title ?? null,
  )

  return (
    <nav aria-label="Main" className="flex flex-1 flex-col overflow-y-auto font-heading px-5 pb-8 pt-6 md:px-8">
      {navItems.map((item, i) => (
        <motion.div key={item.title} {...rowMotion(i)}>
          {item.children ? (
            <MobileMenuGroup
              index={i + 1}
              item={item}
              pathname={pathname}
              open={openGroup === item.title}
              onToggle={() => setOpenGroup((g) => (g === item.title ? null : item.title))}
              onNavigate={onClose}
            />
          ) : (
            <MobileMenuLink index={i + 1} title={item.title} href={item.href!} active={isActivePath(pathname, item.href!)} onNavigate={onClose} />
          )}
        </motion.div>
      ))}

      <motion.div {...rowMotion(navItems.length)} className="mt-7 flex flex-col gap-4">
        <a
          href={PORTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-secondary text-base font-bold text-secondary-foreground transition-colors hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
        >
          Visit portal <ArrowRight aria-hidden="true" className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>

        <div className="flex items-center justify-between text-[13px] text-primary-foreground/65">
          <a href={`mailto:${contact.email}`} className="hover:text-primary-foreground">{contact.email}</a>
          <a href={`tel:${contact.phones[0].tel}`} className="flex items-center gap-1.5 hover:text-primary-foreground">
            <Phone aria-hidden="true" className="size-3.5" />
            {contact.phones[0].display}
          </a>
        </div>
      </motion.div>
    </nav>
  )
}
