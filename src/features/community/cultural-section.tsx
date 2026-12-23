import { SectionHead } from "@/components/shared/section-head"
import { culturalEvents } from "./community"

/** The cultural calendar: each celebration with its date on the left, like a printed programme. */
export function CulturalSection() {
  return (
    <section aria-labelledby="cultural-heading" className="site-container page-section">
      <SectionHead
        id="cultural-heading"
        label="Cultural Calendar"
        title={<>Celebrating Ghana. <span className="text-secondary">Celebrating Africa.</span></>}
        intro="Our cultural calendar honours the heritage, history, and identity of every child in our community. These are not just events - they are lessons in pride, belonging, and identity."
      />
      <ul className="max-w-4xl border-t border-border">
        {culturalEvents.map((event) => (
          <li key={event.name} className="grid grid-cols-1 gap-2 border-b border-border py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
            <p className="pt-1 font-display text-[1.15rem] font-bold text-foreground">{event.date}</p>
            <div>
              <h3 className="font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">{event.name}</h3>
              <p className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{event.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
