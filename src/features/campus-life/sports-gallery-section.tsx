import Image from "next/image"
import { SectionHead } from "@/components/shared/section-head"
import { sportsActivities } from "./campus-life"

const PHOTO = "https://res.cloudinary.com/dmd0h8mzp/image/upload/c_fill,ar_4:5,w_1000,q_auto,f_auto/v1/home6_nogd8s"

/** Sports: one real photo from Inter-House Sports Day beside the list of sports. */
export function SportGallerySection() {
  return (
    <section id="sports" aria-labelledby="sports-heading" className="site-container page-section">
      <SectionHead id="sports-heading" label="Sports and Physical Education" title={<>Active. Competitive. <span className="text-secondary">Confident.</span></>} />
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-muted lg:aspect-[4/5]">
          <Image src={PHOTO} alt="Pupils competing at HDM Inter-House Sports Day" fill unoptimized priority className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
        </div>
        <ul className="border-t border-border">
          {sportsActivities.map((sport) => (
            <li key={sport.name} className="border-b border-border py-5">
              <h3 className="font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">{sport.name}</h3>
              <p className="mt-1 text-[0.98rem] leading-[1.7] text-foreground/75">{sport.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
