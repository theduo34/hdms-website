import { ClubLists } from "@/features/programmes/club-lists"

/** After School clubs on the Sports & Clubs page, on the banner grey. */
export function ClubsSection() {
  return (
    <section id="clubs" aria-labelledby="clubs-heading" className="bg-muted">
      <div className="site-container page-section">
        <h2 id="clubs-heading" className="section-title section-head">After School.</h2>
        <ClubLists />
      </div>
    </section>
  )
}
