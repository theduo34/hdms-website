import type { ProgrammeStats } from "@/features/programmes"

const statKeys: { key: keyof ProgrammeStats; label: string }[] = [
  { key: "ageRange", label: "Age Range" },
  { key: "classes", label: "Classes" },
  { key: "hours", label: "School Hours" },
  { key: "perClass", label: "Per Class" },
]

/** The programme's key facts: four short facts on a soft grey panel. */
export function ProgrammeStatsBar({ stats }: { stats: ProgrammeStats }) {
  return (
    <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 rounded-3xl bg-muted px-6 py-7 md:grid-cols-4 md:px-10 md:py-8">
      {statKeys.map(({ key, label }) => (
        <div key={key}>
          <dt className="text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/60">{label}</dt>
          <dd className="mt-2 font-display text-[clamp(1.15rem,1.8vw,1.45rem)] font-bold leading-tight text-foreground">{stats[key]}</dd>
        </div>
      ))}
    </dl>
  )
}
