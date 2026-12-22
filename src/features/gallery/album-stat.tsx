import type { LucideIcon } from 'lucide-react'

/** A big number with a small label, e.g. "24 Photos". */
export function AlbumStat({ value, label, icon: Icon }: { value: number; label: string; icon: LucideIcon }) {
    return (
        <div>
            <dd className="mb-1 block font-display text-[2rem] font-bold leading-none tabular-nums text-foreground">{value}</dd>
            <dt className="flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.16em] text-foreground/60">
                <Icon className="size-3.5" aria-hidden="true" />
                {label}
            </dt>
        </div>
    )
}
