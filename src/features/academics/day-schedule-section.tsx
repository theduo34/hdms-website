import { SectionTag } from "@/components/shared/section-tag"
import { schoolDaySchedule } from "@/features/campus-life/campus-life"

/** The school day as a timeline: time on the left, what happens on the right. */
export function DayScheduleSection() {
  return (
    <section id="schedule" aria-labelledby="schedule-heading" className="site-container page-section">
      <div className="section-head">
        <SectionTag label="Monday to Friday" />
        <h2 id="schedule-heading" className="section-title">
          The Day, <span className="text-secondary">Hour by Hour.</span>
        </h2>
      </div>

      <ol className="max-w-3xl border-t border-border">
        {schoolDaySchedule.map((item) => (
          <li key={item.time} className="grid grid-cols-[5.5rem_1fr] gap-5 border-b border-border py-5 md:grid-cols-[8rem_1fr] md:gap-10">
            <time className="pt-0.5 font-display text-[1.05rem] font-bold tabular-nums text-foreground md:text-[1.2rem]">{item.time}</time>
            <div>
              <h3 className="font-heading text-[1.1rem] font-semibold tracking-tight text-foreground">{item.label}</h3>
              <p className="mt-1 text-[0.98rem] leading-[1.7] text-foreground/75">{item.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
