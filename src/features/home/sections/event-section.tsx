import { AnimateInView } from "@/components/shared/animate-in-view"
import { CTAButton } from "@/components/shared/cta-button"
import { HDMLetters } from "@/components/shared/hdm-letters"
import { SectionLabel } from "@/components/shared/section-label"
import { EventsCalendar } from "@/features/home/cards/events-calendar"
import { toIso } from "@/features/home/event-calendar"
import type { CalendarEvent } from "@/features/calender/calender"

/** Categories that are real gatherings (not term dates or closures), so they belong in Event structured data. */
const SCHEMA_CATEGORIES = new Set(["event", "sports", "cultural"])

function eventJsonLd(events: CalendarEvent[], today: string) {
  return events
    // Only upcoming gatherings go into structured data
    .filter((e) => SCHEMA_CATEGORIES.has(e.category) && (e.endDate ?? e.date) >= today)
    .slice(0, 6)
    .map((e) => ({
      "@context": "https://schema.org",
      "@type": "Event",
      name: e.title,
      startDate: e.date,
      ...(e.endDate ? { endDate: e.endDate } : {}),
      ...(e.description ? { description: e.description } : {}),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: e.location ? `${e.location}, HDM Heaven's Dew Montessori` : "HDM Heaven's Dew Montessori",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Atekyem, New Juaben South",
          addressLocality: "Koforidua",
          addressRegion: "Eastern Region",
          addressCountry: "GH",
        },
      },
      organizer: { "@type": "Organization", name: "HDM Heaven's Dew Montessori", url: "https://www.hdm.edu.gh" },
      url: `https://www.hdm.edu.gh/calender?event=${e.id}`,
    }))
}

export function EventsSection({ events }: { events: CalendarEvent[] }) {
  const today = toIso(new Date())
  const jsonLd = eventJsonLd(events, today)

  return (
    <section id="events" aria-labelledby="events-heading" className="section relative overflow-hidden bg-background">
      {jsonLd.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      )}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.04]">
        <HDMLetters variant="centered" size="full" filled color="var(--color-primary)" animate={false} />
      </div>

      <div className="section-inner relative z-10">
        <AnimateInView yOffset={5} duration={0.6} once className="mb-12 flex justify-center">
          <SectionLabel label="UPCOMING EVENTS" textColor="var(--color-foreground)" />
        </AnimateInView>

        <div className="mb-12 flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-start">
          <div className="flex flex-col gap-4">
            <h2 id="events-heading" className="section-title">
              SEE WHAT GOES ON
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-foreground/70">
              Stay up to date and make sure you never miss out on exciting events and performances.
            </p>
          </div>
        </div>

        <AnimateInView yOffset={10} duration={0.7} once>
          <EventsCalendar events={events} today={today} />
        </AnimateInView>

        <div className="mt-10 flex justify-center">
          <CTAButton
            href="/calender"
            className="w-fit border border-primary bg-transparent py-6 text-foreground hover:bg-primary hover:text-primary-foreground"
          >
            View Full Calendar
          </CTAButton>
        </div>
      </div>
    </section>
  )
}
