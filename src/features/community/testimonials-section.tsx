import { SectionHead } from "@/components/shared/section-head"
import type { TestimonialItem } from "@/features/home/cards/parent-voice-card"
import { TestimonialsList } from "./testimonials-list"

/** What families say, on the banner grey. Loaded on the server; hidden when there are none. */
export function TestimonialsSection({ items }: { items: TestimonialItem[] }) {
  if (items.length === 0) return null

  return (
    <section aria-labelledby="testimonials-heading" className="bg-muted">
      <div className="site-container page-section">
        <SectionHead id="testimonials-heading" label="Parent Voices" title={<>What Our <span className="text-secondary">Families Say.</span></>} />
        <TestimonialsList items={items} />
      </div>
    </section>
  )
}
