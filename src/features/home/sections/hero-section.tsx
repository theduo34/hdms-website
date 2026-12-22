"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { NewsSection } from "@/features/home/sections/new-section";
import { PhotoStrip } from "@/features/home/cards/photo-strip";
import { HeroVideo } from "@/features/home/cards/hero-video";
import { AnimateInView } from "@/components/shared/animate-in-view";
import { CTAButton } from "@/components/shared/cta-button";
import { headingStyle } from "@/styles/font";
import type { HomeNewsPost, StripPhoto } from "@/features/home/home-queries";

export function HeroSection({ news, photos }: { news: HomeNewsPost[]; photos: StripPhoto[] }) {
  const [stripPaused, setStripPaused] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Gentle parallax as the hero scrolls away. Skipped for "reduce motion".
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-visible bg-background"
    >
      <div className="relative flex h-[85vh] w-full items-center justify-center overflow-hidden md:h-[95vh]">
        <HeroVideo />

        <motion.div
          style={reduceMotion ? undefined : { y: yText, opacity: opacityText }}
          className="relative z-10 mx-auto -mt-6 flex w-full max-w-7xl md:-mt-4 flex-col items-center justify-center px-6 text-center md:px-12"
        >
          {/* Rendered visible on first paint: the headline is part of the page's main content (LCP). */}
          <h1
            id="hero-heading"
            className="flex flex-col items-center gap-2 text-[clamp(2.0rem,4vw,5rem)] font-black uppercase italic leading-[0.9] tracking-tight text-primary-foreground md:gap-4 md:text-[clamp(2.5rem,6vw,5.5rem)]"
            style={headingStyle}
          >
            <span className="flex flex-row flex-wrap justify-center gap-[clamp(0.5rem,1.5vw,1rem)]">
              <span className="text-secondary">where</span>
              <span>the</span>
              <span className="text-secondary">dew</span>
            </span>
            <span className="flex flex-row flex-wrap justify-center gap-[clamp(0.5rem,1.5vw,1rem)]">
              <span>of</span>
              <span className="text-secondary">heaven</span>
              <span>
                falls
                <span aria-hidden="true" className="motion-safe:animate-pulse">…</span>
              </span>
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base font-medium tracking-wide text-primary-foreground/90 md:mt-10 md:text-lg lg:text-xl">
            A Private Montessori School nurturing young minds with Faith, Diligence, and Excellence.
          </p>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row md:mt-10">
            <CTAButton href="/admissions/apply" variant="secondary" className="w-full font-bold sm:w-auto">
              Apply now
            </CTAButton>
            <CTAButton href="/admissions/visit-campus" className="w-full font-bold sm:w-auto">
              Book a visit
            </CTAButton>
          </div>
        </motion.div>
      </div>

      <AnimateInView yOffset={5} duration={1} once className="relative z-20 -mt-24 md:-mt-32">
        <PhotoStrip photos={photos} paused={stripPaused} />
        <NewsSection
          posts={news}
          onToggleStrip={() => setStripPaused((p) => !p)}
          stripPaused={stripPaused}
        />
      </AnimateInView>
    </section>
  );
}
