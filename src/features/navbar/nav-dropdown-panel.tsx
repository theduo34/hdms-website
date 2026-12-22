import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { isActivePath, type NavItem } from "./nav-data"
import { MenuIconTile } from "./menu-icon-tile"

/**
 * Desktop dropdown contents: icon, title and one-line description for each page, plus a footer link.
 * The current page is marked in gold, the same way as in the mobile menu. The panel box is drawn by MainNavMenu.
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
                  "group flex items-center gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-primary-foreground/8 focus-visible:bg-primary-foreground/8 focus-visible:outline-none",
                  active && "bg-primary-foreground/[0.06]",
                )}
              >
                <MenuIconTile icon={icon} />
                <span className="min-w-0">
                  <span className={cn("block text-[15px] font-semibold", active && "text-secondary")}>{title}</span>
                  <span className="block truncate text-[13px] text-primary-foreground/60">{body}</span>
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
          className="mt-1 flex items-center justify-between rounded-xl border-t border-primary-foreground/10 px-3.5 pb-2.5 pt-3 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/8 focus-visible:bg-primary-foreground/8 focus-visible:outline-none"
        >
          {item.footer.title}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      )}
    </div>
  )
}
