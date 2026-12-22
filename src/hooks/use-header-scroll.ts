"use client"

import { useEffect, useState } from "react"

/** Sticky bars that should take the header's place mark themselves with this attribute and stick at top-0. */
export const HEADER_TAKEOVER_ATTR = "data-header-takeover"

/**
 * `atTop`: the page is scrolled less than `threshold` pixels from the top.
 * `hidden`: a sticky filter bar (marked with data-header-takeover) has reached the top of the screen,
 * so the header slides away and the bar takes its place. It comes back when the bar scrolls back down.
 */
export function useHeaderScroll(threshold = 24) {
  const [atTop, setAtTop] = useState(true)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let ticking = false
    const update = () => {
      setAtTop(window.scrollY < threshold)
      const bars = document.querySelectorAll<HTMLElement>(`[${HEADER_TAKEOVER_ATTR}]`)
      setHidden(Array.from(bars).some((bar) => bar.getBoundingClientRect().top <= 1))
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [threshold])

  return { atTop, hidden }
}
