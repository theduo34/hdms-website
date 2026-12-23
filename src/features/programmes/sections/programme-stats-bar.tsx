import type { ProgrammeStats } from "@/features/programmes"

const statKeys: { key: keyof ProgrammeStats; label: string }[] = [
  { key: "ageRange", label: "Age Range" },
  { key: "classes", label: "Classes" },
  { key: "hours", label: "School Hours" },
  { key: "perClass", label: "Per Class" },
]

/** The programme's key facts as a plain row of four, divided by thin lines. */
export function ProgrammeStatsBar({ stats }: { stats: ProgrammeStats }) {
  return (
    <dl className="mt-12 grid grid-cols-2 border-y border-border md:grid-cols-4">
      {statKeys.map(({ key, label }, i) => (
        <div
          key={key}
          className={[
            "py-5 md:px-6 md:py-6",
            i % 2 === 1 ? "border-l border-border pl-5" : "",
            i >= 2 ? "border-t border-border md:border-t-0" : "",
            i === 2 ? "md:border-l md:pl-6" : "",
            i === 0 ? "md:pl-0" : "",
          ].join(" ")}
        >
          <dt className="text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/60">{label}</dt>
          <dd className="mt-2 font-display text-[clamp(1.15rem,1.8vw,1.45rem)] font-bold leading-tight text-foreground">{stats[key]}</dd>
        </div>
      ))}
    </dl>
  )
}
