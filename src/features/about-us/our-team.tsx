import Image from 'next/image'
import { team } from './about'
import { AnimateInView } from '@/components/shared/animate-in-view'
import { SectionTag } from '@/components/shared/section-tag'

export function OurTeam() {
    const [principal, director, ...rest] = team.members

    return (
        <section id="team" aria-labelledby="team-heading" className="page-section">

            <AnimateInView yOffset={10} duration={0.8} delay={0.05} className="section-head">
                <SectionTag label="Our Leadership" />
                <h2 id="team-heading" className="section-title">
                    Meet Our <span className="text-secondary">Leaders.</span>
                </h2>
            </AnimateInView>

            <AnimateInView yOffset={20} duration={0.9} delay={0.15} className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {[principal, director].map((member) => (
                    <article key={member.name} className="group relative overflow-hidden rounded-2xl bg-muted">
                        <div className="relative aspect-4/3 w-full overflow-hidden">
                            <Image
                                src={member.image}
                                alt={`${member.name}, ${member.role}`}
                                fill
                                sizes="(max-width: 768px) 100vw, 40vw"
                                className="object-cover object-top transition-transform duration-1200 ease-in-out group-hover:scale-[1.04]"
                            />
                        </div>
                        <div className="flex flex-col gap-2 px-6 py-5">
                            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/60">{member.role}</p>
                            <h3 className="font-heading font-semibold leading-tight tracking-tight text-foreground" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
                                {member.name}
                            </h3>
                            <p className="mt-1 text-[0.9rem] leading-[1.75] text-foreground/70">{member.bio}</p>
                        </div>
                    </article>
                ))}
            </AnimateInView>

            {rest.length > 0 && (
                <AnimateInView yOffset={15} duration={0.8} delay={0.2} className="mt-16 md:mt-20">
                    <SectionTag label="School Leadership" as="h3" />
                    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        {rest.map((member) => (
                            <li key={member.name} className="group relative overflow-hidden rounded-2xl bg-muted">
                                <div className="relative aspect-3/4 w-full overflow-hidden">
                                    <Image
                                        src={member.image}
                                        alt={`${member.name}, ${member.role}`}
                                        fill
                                        sizes="(max-width: 768px) 50vw, 20vw"
                                        className="object-cover object-top transition-transform duration-1200 ease-in-out group-hover:scale-[1.04]"
                                    />
                                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent to-60%" />
                                    <div className="absolute inset-x-0 bottom-0 p-3">
                                        <p className="mb-0.5 text-[10px] font-semibold uppercase leading-none tracking-[0.22em] text-secondary">
                                            {member.role}
                                        </p>
                                        <p className="font-heading text-sm font-semibold leading-snug text-white">{member.name}</p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </AnimateInView>
            )}
        </section>
    )
}
