"use client"

import { useEffect, useState } from "react"

/** True while the page is scrolled less than `threshold` pixels from the top. */
export function useHeaderScroll(threshold = 24) {
  const [atTop, setAtTop] = useState(true)

  useEffect(() => {
    let ticking = false
    const update = () => {
      setAtTop(window.scrollY < threshold)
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
    return () => window.removeEventListener("scroll", onScroll)
  }, [threshold])

  return { atTop }
}
