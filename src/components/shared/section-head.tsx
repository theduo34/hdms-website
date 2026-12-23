import type { ReactNode } from "react"
import { SectionTag } from "@/components/shared/section-tag"
import { cn } from "@/lib/utils"

type Props = {
  /** id for the h2, used by the section's aria-labelledby */
  id: string
  label: string
  title: ReactNode
  intro?: ReactNode
  className?: string
}

/** Standard inner-page section heading: gold-rule label, serif title (gold accent words), optional intro. */
export function SectionHead({ id, label, title, intro, className }: Props) {
  return (
    <div className={cn("section-head", className)}>
      <SectionTag label={label} />
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-[62ch] text-[1.02rem] leading-[1.8] text-foreground/75">{intro}</p>}
    </div>
  )
}
