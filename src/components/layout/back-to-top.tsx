"use client"

import { headingStyle } from "@/styles/font"

export function BackToTop() {
  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <button
      type="button"
      onClick={toTop}
      className="min-h-11 px-4 text-[15px] font-black uppercase italic tracking-[0.25em] text-secondary-foreground transition-opacity duration-300 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:text-[17px]"
      style={headingStyle}
    >
      Back to top
    </button>
  )
}
