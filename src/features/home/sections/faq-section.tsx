import Link from "next/link"
import { AnimateInView } from "@/components/shared/animate-in-view"
import { HomeFaqList } from "@/features/home/cards/home-faq-list"

/** Home FAQ: title and lead on the left, the questions on the right. */
export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section bg-background">
      <div className="section-inner grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <AnimateInView yOffset={24} duration={0.7} once>
          <h2 id="faq-heading" className="section-title uppercase">
            Common questions
          </h2>
          <p className="mt-5 max-w-[560px] text-lg leading-relaxed text-foreground/70 md:text-xl">
            Can&apos;t find it here?{" "}
            <Link href="/contact" className="font-bold text-foreground underline underline-offset-4 hover:underline">
              Contact us
            </Link>
            .
          </p>
        </AnimateInView>

        <HomeFaqList />
      </div>
    </section>
  )
}
