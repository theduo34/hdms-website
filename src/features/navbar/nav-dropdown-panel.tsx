import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { isActivePath, type NavItem } from "./nav-data"
import { MenuIconTile } from "./menu-icon-tile"

/**
 * Desktop dropdown contents: icon, title and one-line description for each page, plus a footer link.
 * White, like the mobile menu; the current page gets a gold bar and bold text (gold text is unreadable on white). The panel box is drawn by MainNavMenu.
 */
export function NavDropdownPanel({
  item,
  id,
  pathname,
  onNavigate,
}: {
  item: NavItem
  id: string
  pathname: string
  onNavigate: () => void
}) {
  return (
    <div id={id}>
      <ul className="grid grid-cols-2 gap-0.5">
        {item.children?.map(({ title, href, body, icon }) => {
          const active = isActivePath(pathname, href)
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-foreground/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  active && "bg-foreground/[0.04] before:absolute before:inset-y-3 before:left-0 before:w-1 before:rounded-full before:bg-secondary",
                )}
              >
                <MenuIconTile icon={icon} />
                <span className="min-w-0">
                  <span className={cn("block text-[15px]", active ? "font-bold" : "font-semibold")}>{title}</span>
                  <span className="block truncate text-[13px] text-foreground/70">{body}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
      {item.footer && (
        <Link
          href={item.footer.href}
          onClick={onNavigate}
          className="mt-1 flex items-center justify-between rounded-xl border-t border-foreground/10 px-3.5 pb-2.5 pt-3 text-[14px] font-semibold text-foreground transition-colors hover:bg-foreground/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          {item.footer.title}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      )}
    </div>
  )
}
