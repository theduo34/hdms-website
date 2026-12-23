"use client"

import { AnimatePresence, motion } from "motion/react"
import { X } from "lucide-react"
import { SchoolLogo } from "@/components/layout/school-logo"
import { MobileMenu } from "./mobile-menu"

const EASE_IN = [0.16, 1, 0.3, 1] as const
const EASE_OUT = [0.7, 0, 0.84, 0] as const

/** Full-screen white menu that slides down from the top on phones and tablets. Its top bar is the same navy as the site header. */
export function NavOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ y: "-100%" }}
          animate={{ y: 0, transition: { duration: 0.7, ease: EASE_IN } }}
          exit={{ y: "-100%", transition: { duration: 0.5, ease: EASE_OUT, delay: 0.1 } }}
          className="fixed inset-0 z-[60] flex flex-col overflow-hidden bg-background text-foreground lg:hidden"
        >
          <div className="flex h-14 shrink-0 items-center justify-between bg-primary px-4 text-primary-foreground md:h-[72px] md:px-8">
            <SchoolLogo showName size="sm" onNavigate={onClose} className="md:[&>span:first-child]:size-12" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              autoFocus
              className="grid size-11 place-items-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <MobileMenu onClose={onClose} />

          {/* Decorative gold ring rising from the bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[560px] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full border border-secondary/60 shadow-[0_0_0_40px_color-mix(in_oklch,var(--color-secondary)_4%,transparent),0_0_0_80px_color-mix(in_oklch,var(--color-secondary)_3%,transparent)]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
