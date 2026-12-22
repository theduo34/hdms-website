import Image from "next/image"
import Link from "next/link"
import type { NextStep } from "@/features/home/next-steps"
import { brandTone } from "@/lib/brand-tones"

/** A coloured action card. The whole card is one link; the CTA text is always visible. */
export function NextStepCard({ step, index }: { step: NextStep; index: number }) {
  const tone = brandTone(index)
  const Icon = step.icon

  return (
    <article
      className="group relative flex min-h-80 flex-col justify-between gap-6 overflow-hidden rounded-3xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.10)] transition-transform duration-300 focus-within:-translate-y-1.5 hover:-translate-y-1.5"
      style={{ background: tone.bg }}
    >
      <div className="relative z-10 flex items-start justify-between gap-4">
        <h3 className="font-heading text-3xl font-semibold leading-tight tracking-tight" style={{ color: tone.fg }}>
          {step.title.split("\n").map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </h3>
        <span
          aria-hidden="true"
          className="mt-1 flex size-11 shrink-0 items-center justify-center rounded-full border-2"
          style={{ borderColor: tone.fg, color: tone.fg }}
        >
          <Icon className="size-5" />
        </span>
      </div>

      <p className="relative z-10 max-w-[60%] text-sm leading-relaxed opacity-90 sm:max-w-[55%]" style={{ color: tone.text }}>
        {step.description}
      </p>

      <Link
        href={step.href}
        className="relative z-10 flex w-fit items-center gap-3 text-xs font-black uppercase tracking-[0.2em] after:absolute after:-inset-[100vmax] after:content-[''] focus-visible:outline-none"
        style={{ color: tone.fg }}
      >
        {step.cta}
        <span aria-hidden="true" className="block h-px w-10 transition-[width] duration-300 group-hover:w-16" style={{ background: tone.fg }} />
      </Link>

      <div className="absolute bottom-0 right-0 h-[70%] w-[48%]">
        <Image src={step.image} alt="" fill sizes="(max-width: 768px) 45vw, 15vw" className="object-cover object-top" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to right, ${tone.bg} 0%, transparent 60%)` }} />
      </div>

      {/* Visible focus ring for keyboard users, drawn around the whole card */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl ring-4 ring-transparent ring-inset transition group-has-[:focus-visible]:ring-secondary" />
    </article>
  )
}
