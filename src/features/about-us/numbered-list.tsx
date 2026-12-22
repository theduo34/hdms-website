/**
 * Numbered rows (values, principles). On desktop the description slides in on hover;
 * on phones it is always shown under the title.
 */
export function NumberedList({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <ol>
      {items.map((item, i) => (
        <li key={item.title} className="num-row group">
          <span
            aria-hidden="true"
            className="absolute inset-0 hidden -translate-x-full bg-secondary/6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 md:block"
          />
          <span aria-hidden="true" className="relative z-10 font-heading text-sm font-semibold tabular-nums text-foreground/30 transition-colors duration-300 group-hover:text-secondary">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="relative z-10 md:contents">
            <span className="block font-heading font-medium leading-tight tracking-tight text-foreground" style={{ fontSize: "clamp(1.5rem,3.2vw,2.5rem)" }}>
              {item.title}
            </span>
            <span className="mt-1.5 block text-[0.9rem] leading-relaxed text-foreground/70 md:hidden">{item.desc}</span>
          </div>
          <span className="relative z-10 hidden max-w-xs translate-y-1 text-right text-[0.9rem] leading-relaxed text-foreground/70 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:block">
            {item.desc}
          </span>
        </li>
      ))}
    </ol>
  )
}
