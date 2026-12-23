"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import type { TestimonialItem } from "@/features/home/cards/parent-voice-card"
import { TestimonialCard } from "./testimonial-card"

const PAGE = 9

/** Testimonials grid; the first nine show straight away, the rest behind "Show more". */
export function TestimonialsList({ items }: { items: TestimonialItem[] }) {
  const [count, setCount] = useState(PAGE)
  const remaining = items.length - count

  return (
    <>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, count).map((item) => (
          <li key={item.id}>
            <TestimonialCard item={item} />
          </li>
        ))}
      </ul>
      {remaining > 0 && (
        <button
          type="button"
          onClick={() => setCount((c) => c + PAGE)}
          className="group mt-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/20 px-6 text-[12px] font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground/50"
        >
          Load more · {remaining} remaining
          <ChevronDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
        </button>
      )}
    </>
  )
}
