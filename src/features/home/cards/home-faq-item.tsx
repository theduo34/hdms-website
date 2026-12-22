"use client"

import { motion } from "motion/react"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

const EASE = [0.16, 1, 0.3, 1] as const

/** One question: a "+" that turns into "×" and an answer that slides open and closed smoothly. */
export function HomeFaqItem({
  id,
  question,
  answer,
  open,
  onToggle,
}: {
  id: string
  question: string
  answer: string
  open: boolean
  onToggle: () => void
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
          {question}
          <span
            aria-hidden="true"
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              open ? "rotate-45 bg-primary text-secondary" : "bg-accent text-primary",
            )}
          >
            <Plus className="size-4" />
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
        <p className="pb-[22px] pl-2 pr-14 text-base leading-relaxed text-foreground/70 md:text-lg">{answer}</p>
      </motion.div>
    </div>
  )
}
