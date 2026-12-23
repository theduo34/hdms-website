import Link from "next/link"
import { SchoolLogo } from "@/components/layout/school-logo"
import { BackToTop } from "@/components/layout/back-to-top"
import { connectLinks, contact, exploreLinks, socials } from "@/features/footer/footer-data"

const heading = "mb-1 text-[15px] font-bold uppercase tracking-widest text-primary-foreground"
const link = "rounded-sm transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"

/**
 * Site footer. A server component: no JavaScript except the small "Back to top" button.
 * On hover the navy panel draws in and the gold behind it shows on the left, right and bottom
 * (`.site-footer` in globals.css). Touch screens have no hover, so they always show the gold strip.
 */
export function Footer() {
    return (
        <footer className="site-footer relative z-10 flex w-full flex-col bg-secondary">
            <div className="site-footer-panel relative z-10 w-full bg-primary pb-12">
                <div className="site-container flex flex-col">
                    <div className="mb-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 sm:gap-y-14 lg:flex lg:justify-between lg:gap-12">
                        {/* Logo + socials take the full first row until desktop; on desktop the four columns spread with equal gaps */}
                        <div className="col-span-2 flex flex-col items-start gap-6 lg:col-span-1">
                            <SchoolLogo showName size="lg" />
                            <ul className="mt-2 flex flex-wrap items-center gap-3" aria-label="HDM Heaven's Dew Montessori on social media">
                                {socials.map(({ icon: Icon, href, label }) => (
                                    <li key={label}>
                                        <a
                                            href={href}
                                            aria-label={`${label} (opens in a new tab)`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/30 text-primary-foreground transition-colors duration-300 hover:border-primary-foreground hover:bg-primary-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                                        >
                                            <Icon className="size-5" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-col items-start gap-6">
                            <h2 className={heading}>Contact</h2>
                            <address className="flex flex-col gap-1.5 text-sm font-medium not-italic text-primary-foreground/90">
                                {contact.address.map((line) => <span key={line}>{line}</span>)}
                                <span className="mt-4 flex flex-col gap-1.5 sm:block">
                                    {contact.phones.map((p, i) => (
                                        <span key={p.tel}>
                                            {i > 0 && <span aria-hidden="true" className="hidden whitespace-pre sm:inline">  ||  </span>}
                                            <a href={`tel:${p.tel}`} className={link}>{p.display}</a>
                                        </span>
                                    ))}
                                </span>
                            </address>
                        </div>

                        {/* Below desktop, Explore sits at the right edge, opposite Contact */}
                        <nav aria-label="Explore" className="flex flex-col items-end gap-6 text-right lg:items-start lg:text-left">
                            <h2 className={heading}>Explore</h2>
                            <ul className="flex flex-col items-end gap-3 lg:items-start text-sm font-medium text-primary-foreground/90">
                                {exploreLinks.map(({ label, href }) => (
                                    <li key={label}><Link href={href} className={link}>{label}</Link></li>
                                ))}
                            </ul>
                        </nav>

                        <nav aria-label="Connect" className="flex flex-col items-start gap-6">
                            <h2 className={heading}>Connect</h2>
                            <ul className="flex flex-col gap-3 text-sm font-medium text-primary-foreground/90">
                                {connectLinks.map(({ label, href }) => (
                                    <li key={label}><Link href={href} className={link}>{label}</Link></li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    <div className="flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 lg:flex-row lg:items-start lg:gap-16">
                        <p className="max-w-3xl text-center text-[10px] leading-relaxed text-primary-foreground/60 md:text-[11px] lg:text-left">
                            Heaven&apos;s Dew Montessori School does not discriminate and welcomes people of all
                            backgrounds and beliefs.
                        </p>
                        <p className="shrink-0 whitespace-nowrap text-center text-[10px] text-primary-foreground/60 md:text-[11px] lg:text-right">
                            {`© ${new Date().getFullYear()} HDM Heaven's Dew Montessori. All rights reserved.`}
                        </p>
                    </div>
                </div>
            </div>

            <div className="site-footer-strip flex items-center justify-center overflow-hidden">
                <BackToTop />
            </div>
        </footer>
    )
}
