"use client"

import { useState } from "react"
import { HomeFaqItem } from "@/features/home/cards/home-faq-item"
import { homeFaqs } from "@/features/home/home-faq"

/**
 * The questions parents ask most. One answer open at a time (the first starts open).
 * Answers stay in the HTML when closed, so search engines still read them.
 */
export function HomeFaqList() {
  const [open, setOpen] = useState(0)

  return (
    <div className="border-t border-border">
      {homeFaqs.map((faq, i) => (
        <HomeFaqItem
          key={faq.question}
          id={`home-faq-${i}`}
          question={faq.question}
          answer={faq.answer}
          open={open === i}
          onToggle={() => setOpen(open === i ? -1 : i)}
        />
      ))}
    </div>
  )
}
