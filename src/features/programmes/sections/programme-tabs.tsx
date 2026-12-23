"use client"

import { useEffect, useState, type ReactNode } from "react"
import { LayoutGroup, motion } from "motion/react"
import { cn } from "@/lib/utils"

type Tab = { id: string; label: string }

/**
 * Programme switcher. Every panel is already in the page (server-rendered, good for search); the tabs
 * show one at a time. The chosen programme goes in the address (#upper-primary) so it can be shared.
 */
export function ProgrammeTabs({ tabs, panels }: { tabs: Tab[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0)

  // Open the programme named in the address, if any
  useEffect(() => {
    const fromHash = tabs.findIndex((t) => `#${t.id}` === window.location.hash)
    if (fromHash > 0) setActive(fromHash)
  }, [tabs])

  const choose = (i: number) => {
    setActive(i)
    window.history.replaceState(null, "", `#${tabs[i].id}`)
  }

  return (
    <>
      <div className="site-container pt-8 md:pt-10">
        <LayoutGroup id="programme-tabs">
          <div role="tablist" aria-label="Programmes" className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((tab, i) => {
              const selected = i === active
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => choose(i)}
                  className={cn(
                    "relative flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full px-5 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary",
                    selected ? "text-secondary-foreground" : "bg-muted text-foreground/70 hover:text-foreground",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="programme-tab-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-secondary"
                      transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </LayoutGroup>
      </div>

      {panels.map((panel, i) => (
        <div key={tabs[i].id} id={`panel-${tabs[i].id}`} role="tabpanel" aria-labelledby={`tab-${tabs[i].id}`} hidden={i !== active}>
          {panel}
        </div>
      ))}
    </>
  )
}
