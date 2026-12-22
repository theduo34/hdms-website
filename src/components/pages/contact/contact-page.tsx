import { SmoothScroll } from '@/components/layout/smooth-scroll'
import { ContactHero } from '@/features/contact/contact-hero'
import { ContactInfoSection } from '@/features/contact/contact-info-section'
import { ContactMessageSection } from '@/features/contact/contact-message-section'
import { ContactCtaSection } from '@/features/contact/contact-cta-section'

export function ContactPage() {
    return (
        <main className="flex min-h-screen w-full flex-col bg-background text-foreground">
            <SmoothScroll>
                <ContactHero />
                <ContactInfoSection />
                <ContactMessageSection />
                <ContactCtaSection />
            </SmoothScroll>
        </main>
    )
}
