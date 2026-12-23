import { cn } from "@/lib/utils"

type Props = {
  label: string
  textColor?: string
  lineColor?: string
  className?: string
}

/** Small uppercase label with a gold rule underneath. Centred by default; pass `items-start` to left-align. */
export function SectionLabel({ label, textColor, lineColor, className }: Props) {
  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <p
        className="text-[11px] font-bold tracking-[0.3em]"
        style={{ color: textColor ?? "var(--color-primary-foreground)" }}
      >
        {label}
      </p>
      <div
        aria-hidden="true"
        className="h-[3px] w-14 rounded-full"
        style={{ background: lineColor ?? "var(--color-secondary)" }}
      />
    </div>
  )
}
