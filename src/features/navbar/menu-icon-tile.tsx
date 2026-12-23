import type { LucideIcon } from "lucide-react"

/** Small rounded tile holding a menu icon. Used in the desktop dropdown. */
export function MenuIconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-foreground/[0.06]">
      <Icon aria-hidden="true" className="size-4" />
    </span>
  )
}
