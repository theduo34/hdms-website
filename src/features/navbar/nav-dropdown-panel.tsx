import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { NavItem } from "./nav-data"

/** Desktop dropdown contents: icon, title and one-line description for each page, plus a footer link. The panel box is drawn by MainNavMenu. */
export function NavDropdownPanel({ item, id, onNavigate }: { item: NavItem; id: string; onNavigate: () => void }) {
  return (
    <div id={id}>
      <ul className="grid grid-cols-2 gap-0.5">
        {item.children?.map(({ title, href, body, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              className="group flex items-center gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-primary-foreground/8 focus-visible:bg-primary-foreground/8 focus-visible:outline-none"
            >
              <Icon aria-hidden="true" strokeWidth={1.8} className="size-[18px] shrink-0" />
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold">{title}</span>
                <span className="block truncate text-[13px] text-primary-foreground/60">{body}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {item.footer && (
        <Link
          href={item.footer.href}
          onClick={onNavigate}
          className="mt-1 flex items-center justify-between rounded-xl border-t border-primary-foreground/10 px-3.5 pb-2.5 pt-3 text-[14px] font-bold text-secondary transition-colors hover:bg-primary-foreground/8 focus-visible:bg-primary-foreground/8 focus-visible:outline-none"
        >
          {item.footer.title}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      )}
    </div>
  )
}
