import { cn } from "@/lib/utils"

type Props = {
  label: string
  /** "light" for navy or coloured backgrounds. */
  tone?: "default" | "light"
  /** Render the label as a heading when it names a sub-section (e.g. a list title). */
  as?: "p" | "h3"
  className?: string
}

/**
 * Left-aligned section label: a short gold rule followed by small uppercase text.
 * The inner-page counterpart of the centred SectionLabel used on the home page.
 */
export function SectionTag({ label, tone = "default", as: Tag = "p", className }: Props) {
  return (
    <div className={cn("section-tag", className)}>
      <span aria-hidden="true" className="block h-px w-6 shrink-0 bg-secondary" />
      <Tag
        className={cn(
          "text-[11px] font-bold uppercase tracking-[0.3em]",
          tone === "light" ? "text-primary-foreground/70" : "text-foreground/70",
        )}
      >
        {label}
      </Tag>
    </div>
  )
}
