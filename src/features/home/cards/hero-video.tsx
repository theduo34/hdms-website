"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

const POSTER =
  "https://res.cloudinary.com/dmd0h8mzp/image/upload/c_limit,w_1920,q_auto,f_auto/v1/school_building_ftvs0v"
const VIDEO = "/assets/videos/discover-hdm.mp4"

/** True when the visitor's device and settings suit an autoplaying background film. */
function canAutoplayFilm() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  const slow = connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "")
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  return !slow && !reduced
}

/**
 * Hero backdrop. The poster photo renders immediately as the page's main image (LCP);
 * the film plays on phones and laptops alike, is skipped on data saver, 2G or reduced motion,
 * and can be paused.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    // Deciding after mount keeps the server HTML identical for every visitor.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(canAutoplayFilm())
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      // Rejected when the browser refuses playback; the button then keeps showing "play".
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  return (
    <>
      <div className="absolute inset-0 bg-primary" />
      <Image
        src={POSTER}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-70"
      />

      {enabled && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={POSTER}
          onCanPlay={() => setReady(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-105 object-cover transition-opacity duration-1000"
          style={{ opacity: ready ? 0.7 : 0 }}
        >
          <source src={VIDEO} type="video/mp4" />
        </video>
      )}

      <div className="pointer-events-none absolute inset-0 bg-primary/40 mix-blend-multiply" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-transparent to-primary/20" />

      {enabled && ready && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background film" : "Play background film"}
          className="absolute bottom-36 right-4 z-20 flex size-11 items-center justify-center rounded-full border border-primary-foreground/60 text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary md:bottom-44 md:right-16"
        >
          {playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
        </button>
      )}
    </>
  )
}
