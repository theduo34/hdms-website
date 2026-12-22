"use client"

import { motion } from "motion/react"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * One open/close row: a "+" that turns into "×" and a body that slides open and closed smoothly.
 * Used by the home FAQ and the About page principles. `number` shows a 01, 02… index before the title.
 */
export function ExpandItem({
  id,
  question,
  answer,
  open,
  onToggle,
  number,
}: {
  id: string
  question: string
  answer: string
  open: boolean
  onToggle: () => void
  number?: number
}) {
  return (
    <div className="border-b border-border">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-2 py-5 text-left font-heading text-lg font-semibold text-foreground md:text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex items-baseline gap-4">
            {number !== undefined && (
              <span aria-hidden="true" className="w-6 shrink-0 text-sm font-semibold tabular-nums text-foreground/40">
                {String(number).padStart(2, "0")}
              </span>
            )}
            {question}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "grid size-11 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              open ? "rotate-45 bg-foreground/10 text-foreground" : "bg-muted text-foreground",
            )}
          >
            <Plus className="size-5" />
          </span>
        </button>
      </h3>

      {/* Always rendered (closed = zero height) so the answer stays in the page for search engines */}
      <motion.div
        id={id}
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="overflow-hidden"
        inert={!open}
      >
        <p className={cn("pb-[22px] pr-16 text-base leading-relaxed text-foreground/70 md:text-lg", number !== undefined ? "pl-12" : "pl-2")}>{answer}</p>
      </motion.div>
    </div>
  )
}
