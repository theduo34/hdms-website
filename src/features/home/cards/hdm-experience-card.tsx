import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, GraduationCap, Home, Landmark, Palette, Star, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { brandTone } from "@/lib/brand-tones"
import type { ExperienceInterface } from "@/features/home"

const ICON_CYCLE = [Landmark, Users, Home, GraduationCap, Palette, Star]

/** Card in the navy → gold → cyan brand rotation, linking into the About page. */
export function HdmExperienceCard({ exp, index }: { exp: ExperienceInterface; index: number }) {
  const { bg, fg } = brandTone(index)
  const Icon = ICON_CYCLE[index % ICON_CYCLE.length]

  return (
    <Link
      href={exp.href}
      className="group relative block h-90 overflow-hidden rounded-2xl transition-transform duration-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary md:h-82 md:hover:-translate-y-1.5"
      style={{ background: bg }}
    >
      <div className="relative z-10 flex w-full flex-row items-start justify-between p-4">
        <h3 className="font-heading text-2xl font-semibold leading-tight tracking-tight" style={{ color: fg }}>
          {exp.title.split(" ").map((word, j) => (
            <span key={j} className="block">{word}</span>
          ))}
        </h3>
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full border"
          style={{ borderColor: fg, color: fg }}
        >
          <Icon className="size-4" />
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[52%] md:h-[40%]">
        <Image
          src={exp.imageUrl}
          alt=""
          fill
          sizes="(max-width: 768px) 75vw, 250px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute left-0 right-0 top-0 h-20"
          style={{ background: `linear-gradient(to bottom, ${bg}, transparent)` }}
        />
      </div>

      {/* Explore indicator: always visible on touch, reveals on hover with a mouse */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-3"
        style={{ background: `linear-gradient(to top, ${bg}, transparent)` }}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.35em]" style={{ color: fg }}>
          Explore
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "flex size-9 items-center justify-center rounded-full border transition-transform duration-300",
            "md:translate-y-1 md:opacity-60 md:group-hover:translate-y-0 md:group-hover:opacity-100",
          )}
          style={{ color: fg, borderColor: fg }}
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  )
}
