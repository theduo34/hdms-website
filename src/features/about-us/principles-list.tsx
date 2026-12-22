"use client"

import { useState } from "react"
import { ExpandItem } from "@/components/shared/expand-item"

/**
 * Montessori principles as an open/close list (same behaviour as the home FAQ).
 * One open at a time, the first starts open; closed text stays in the HTML for search engines.
 */
export function PrinciplesList({ items }: { items: { title: string; desc: string }[] }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="border-t border-border">
      {items.map((item, i) => (
        <ExpandItem
          key={item.title}
          id={`principle-${i}`}
          question={item.title}
          answer={item.desc}
          open={open === i}
          onToggle={() => setOpen(open === i ? -1 : i)}
        />
      ))}
    </div>
  )
}
