"use client"

import Link from "next/link"
import { ArrowRight, Megaphone, Pause, Play } from "lucide-react"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import { CarouselArrows } from "@/components/shared/carousel-arrows"
import { SectionLabel } from "@/components/shared/section-label"
import { NewsCard } from "@/features/home/cards/news-card"
import type { HomeNewsPost } from "@/features/home/home-queries"

export function NewsSection({
  posts,
  onToggleStrip,
  stripPaused,
}: {
  posts: HomeNewsPost[]
  onToggleStrip: () => void
  stripPaused: boolean
}) {
  return (
    <section
      aria-labelledby="news-heading"
      className="relative -mt-64 overflow-hidden bg-primary md:-mt-40"
      style={{ borderRadius: "0 0 50% 50% / 0 0 5rem 5rem" }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute left-8 top-1/2 -translate-y-1/2 select-none opacity-10">
        <Megaphone className="rotate-330 text-primary-foreground" style={{ width: "18rem", height: "18rem", strokeWidth: 1 }} />
      </div>

      <div className="site-container relative mt-4 pb-16 pt-64 md:pt-40">
        <div className="mb-16 flex flex-col items-center gap-8">
          <div className="flex w-full justify-start">
            <button
              type="button"
              onClick={onToggleStrip}
              aria-label={stripPaused ? "Play the photo strip" : "Pause the photo strip"}
              aria-pressed={stripPaused}
              className="flex size-11 items-center justify-center rounded-full text-primary-foreground/70 transition-colors duration-200 hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              {stripPaused ? <Play aria-hidden="true" className="size-5" /> : <Pause aria-hidden="true" className="size-5" />}
            </button>
          </div>
          <SectionLabel label="NEWS & ANNOUNCEMENTS" />
        </div>

        {posts.length > 0 ? (
          <Carousel opts={{ align: "start", loop: posts.length > 2 }} aria-label="Latest news">
            <div className="grid grid-cols-1 items-start gap-12 md:ms-16 lg:grid-cols-[260px_1fr]">
              <div className="flex items-center justify-center">
                <h2 id="news-heading" className="section-title text-center text-primary-foreground">
                  Latest News
                </h2>
              </div>

              {/* Mobile: full-bleed, first card 16px in. Desktop: cards run off the right edge, as on the live site. */}
              <div className="-mx-4 min-w-0 py-2 md:mx-0 lg:mr-[calc(-1*(max(0px,(100vw-1440px)/2)+4rem))]">
                <CarouselContent className="ml-1 md:-ml-3 lg:-ml-4">
                  {posts.map((item) => (
                    <CarouselItem key={item.id} className="basis-[82vw] pl-3 sm:basis-[60%] lg:basis-[496px] lg:pl-4">
                      <NewsCard item={item} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </div>
            </div>

            {/* Arrows centred as before; "All news" on the right, below the cards */}
            <div className="mt-16 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
              <span aria-hidden="true" />
              <CarouselArrows label="news story" />
              <Link
                href="/news-&-announcements"
                className="group inline-flex items-center gap-2 justify-self-end text-xs font-bold uppercase tracking-widest text-primary-foreground underline underline-offset-4 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                All news
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-full border border-primary-foreground/40 transition-[transform,background-color,color] duration-300 group-hover:translate-x-1 group-hover:bg-primary-foreground group-hover:text-primary">
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            </div>
          </Carousel>
        ) : (
          <div className="text-center">
            <h2 id="news-heading" className="section-title text-primary-foreground">
              Latest News
            </h2>
            <Link href="/news-&-announcements" className="mt-6 inline-block text-sm font-bold text-secondary underline underline-offset-4">
              Visit the newsroom
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
