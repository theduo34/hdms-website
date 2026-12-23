import { AnimateInView } from "@/components/shared/animate-in-view"
import { CTAButton } from "@/components/shared/cta-button"
import { ParentVoiceCard, type TestimonialItem } from "@/features/home/cards/parent-voice-card"
import { ParentVoicesIntro } from "@/features/home/cards/parent-voices-intro"
import { ParentVoiceMobileItem } from "@/features/home/cards/parent-voice-mobile-item"

export function ParentVoicesSection({ voices }: { voices: TestimonialItem[] }) {
  if (voices.length === 0) return null

  const col1 = voices.filter((_, i) => i % 2 === 0)
  const col2 = voices.filter((_, i) => i % 2 !== 0)

  return (
    <section id="parent-voices" aria-labelledby="parent-voices-heading" className="section relative overflow-x-clip bg-muted">
      {/* overflow-x-clip (not overflow-hidden) keeps the sticky heading working while clipping the slide-ins */}
      {/* Desktop: two staggered columns beside a sticky heading */}
      <div className="section-left hidden items-start gap-8 lg:ml-0 lg:flex xl:ml-[16%]">
        <ul className="flex w-52 shrink-0 flex-col gap-4">
          {col1.map((voice, i) => (
            <li key={voice.id}><ParentVoiceCard voice={voice} index={i} /></li>
          ))}
        </ul>
        <ul className="mt-20 flex w-52 shrink-0 flex-col gap-4">
          {col2.map((voice, i) => (
            <li key={voice.id}><ParentVoiceCard voice={voice} index={i + 1} /></li>
          ))}
        </ul>

        <AnimateInView xOffset={5} yOffset={0} duration={0.8} once className="sticky top-32 flex flex-col gap-6 self-start pl-10">
          <ParentVoicesIntro headingId="parent-voices-heading" />
          <CTAButton href="/community/parents" variant="outline" className="mt-8 w-fit self-center py-6">
            Meet Our Community
          </CTAButton>
        </AnimateInView>
      </div>

      {/* Phones and tablets: heading, then cards alternating left and right */}
      <div className="flex flex-col gap-12 lg:hidden">
        <AnimateInView yOffset={5} duration={0.6} once>
          <ParentVoicesIntro centered />
        </AnimateInView>

        <ul className="flex flex-col px-4">
          {voices.map((voice, i) => (
            <ParentVoiceMobileItem key={voice.id} voice={voice} index={i} />
          ))}
        </ul>

        <div className="mx-auto flex">
          <CTAButton href="/community/parents" variant="outline" className="w-fit py-6">
            Meet Our Community
          </CTAButton>
        </div>
      </div>
    </section>
  )
}
