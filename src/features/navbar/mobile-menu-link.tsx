import Link from "next/link"
import { ArrowRight } from "lucide-react"

/** A top-level page in the mobile menu: number, large bold title, round arrow. */
export function MobileMenuLink({
  index,
  title,
  href,
  active,
  onNavigate,
}: {
  index: number
  title: string
  href: string
  active: boolean
  onNavigate: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className="group flex items-center justify-between border-b border-primary-foreground/10 py-3.5 focus-visible:outline-none"
    >
      <span className="flex items-baseline gap-3.5">
        <span className="font-mono text-[11px] text-secondary">{String(index).padStart(2, "0")}</span>
        <span className="text-[30px] font-bold leading-tight tracking-tight group-aria-[current=page]:text-secondary">
          {title}
        </span>
      </span>
      <span className="grid size-10 place-items-center rounded-full bg-primary-foreground/10 transition-colors group-hover:bg-primary-foreground/20 group-focus-visible:bg-primary-foreground/20">
        <ArrowRight aria-hidden="true" className="size-[18px] transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}
